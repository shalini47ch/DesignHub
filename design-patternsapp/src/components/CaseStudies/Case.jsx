import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  LocalParking as ParkingIcon,
  Inventory2Outlined as LockerIcon,
  DirectionsCar as RideIcon,
  AccountTreeOutlined as ApproachIcon,
  HubOutlined as EntitiesIcon,
  Code as CodeIcon,
  ArrowForward as ArrowIcon,
  CheckCircleOutline as CheckIcon,
} from "@mui/icons-material";
import "./Case.css";

const studies = [
  {
    id: "parking",
    number: "01",
    title: "Parking Lot",
    subtitle: "Manage capacity, assign spaces, and calculate parking fees.",
    category: "Resource allocation",
    icon: <ParkingIcon />,
    accent: "violet",
    prompt: "Design a parking lot that supports different vehicle sizes, multiple floors, and safe entry and exit.",
    approach: [
      "Clarify the rules: vehicle types, spot sizes, floor layout, pricing, and whether reservations are needed.",
      "Walk through the core flow: find a compatible free spot → issue a ticket → park → pay → release the spot.",
      "Protect availability: make spot assignment atomic so two arriving vehicles cannot claim the same space.",
    ],
    entities: [
      { name: "ParkingLot", role: "Owns floors and coordinates parking operations." },
      { name: "ParkingFloor", role: "Groups spots and reports available capacity." },
      { name: "ParkingSpot", role: "Tracks its size, location, and current vehicle." },
      { name: "Vehicle / Ticket", role: "Represent the parked vehicle and its entry time." },
      { name: "PaymentStrategy", role: "Keeps fee calculation replaceable by pricing rules." },
    ],
    decisions: ["Strategy pattern for pricing", "Enums for vehicle and spot size", "Ticket captures the entry timestamp"],
    code: `from dataclasses import dataclass
from datetime import datetime
from enum import Enum

class Size(Enum):
    MOTORCYCLE = 1
    COMPACT = 2
    LARGE = 3

@dataclass
class Vehicle:
    plate: str
    size: Size

@dataclass
class ParkingSpot:
    spot_id: str
    size: Size
    vehicle: Vehicle | None = None

    def can_fit(self, vehicle: Vehicle) -> bool:
        return self.vehicle is None and self.size.value >= vehicle.size.value

    def park(self, vehicle: Vehicle) -> bool:
        if not self.can_fit(vehicle):
            return False
        self.vehicle = vehicle
        return True

    def release(self) -> Vehicle | None:
        vehicle, self.vehicle = self.vehicle, None
        return vehicle

@dataclass
class Ticket:
    ticket_id: str
    vehicle: Vehicle
    spot: ParkingSpot
    entered_at: datetime

class ParkingLot:
    def __init__(self, spots: list[ParkingSpot]):
        self.spots = spots

    def park(self, vehicle: Vehicle) -> Ticket | None:
        spot = next((s for s in self.spots if s.can_fit(vehicle)), None)
        if spot is None or not spot.park(vehicle):
            return None
        return Ticket(str(id(spot)), vehicle, spot, datetime.now())

    def exit(self, ticket: Ticket) -> None:
        ticket.spot.release()`,
  },
  {
    id: "locker",
    number: "02",
    title: "Amazon Locker",
    subtitle: "Route deliveries into secure, size-matched lockers.",
    category: "Delivery workflow",
    icon: <LockerIcon />,
    accent: "teal",
    prompt: "Design a locker service that accepts a package, assigns a suitable compartment, and lets the recipient collect it securely.",
    approach: [
      "Clarify package dimensions, locker sizes, pickup deadlines, access-code rules, and what happens when delivery fails.",
      "Model explicit transitions: AVAILABLE → RESERVED → OCCUPIED → AVAILABLE; reject invalid transitions.",
      "Separate allocation, notification, and delivery so locker selection can change without rewriting the workflow.",
    ],
    entities: [
      { name: "LockerLocation", role: "Contains a collection of lockers at one address." },
      { name: "Locker", role: "Owns a size, state, and temporary package assignment." },
      { name: "Package", role: "Carries dimensions, tracking ID, and recipient details." },
      { name: "PickupCode", role: "Grants time-limited access to one stored package." },
      { name: "LockerAllocator", role: "Finds the smallest available locker that fits." },
    ],
    decisions: ["State machine for locker lifecycle", "Smallest-fit allocation strategy", "Pickup codes expire and should be single-use"],
    code: `from dataclasses import dataclass
from enum import Enum, auto

class LockerState(Enum):
    AVAILABLE = auto()
    OCCUPIED = auto()

@dataclass(frozen=True)
class Package:
    tracking_id: str
    size: int

@dataclass
class Locker:
    locker_id: str
    size: int
    state: LockerState = LockerState.AVAILABLE
    package: Package | None = None

    def store(self, package: Package) -> bool:
        if self.state is not LockerState.AVAILABLE or package.size > self.size:
            return False
        self.package = package
        self.state = LockerState.OCCUPIED
        return True

    def release(self, pickup_code: str, valid_code: str) -> Package | None:
        if self.state is not LockerState.OCCUPIED or pickup_code != valid_code:
            return None
        package, self.package = self.package, None
        self.state = LockerState.AVAILABLE
        return package

class LockerAllocator:
    @staticmethod
    def assign(lockers: list[Locker], package: Package) -> Locker | None:
        candidates = sorted(
            (locker for locker in lockers
             if locker.state is LockerState.AVAILABLE and locker.size >= package.size),
            key=lambda locker: locker.size,
        )
        for locker in candidates:
            if locker.store(package):
                return locker
        return None`,
  },
  {
    id: "rideshare",
    number: "03",
    title: "Ride Sharing",
    subtitle: "Match riders and drivers, then manage a trip from request to payment.",
    category: "Matching & dispatch",
    icon: <RideIcon />,
    accent: "amber",
    prompt: "Design a ride-hailing service that finds a nearby driver, handles trip state, and calculates a fare.",
    approach: [
      "Set the scope: one rider per trip or pooling, matching radius, cancellation rules, and fare inputs.",
      "Separate responsibilities: matching chooses a driver; Trip owns the lifecycle; FarePolicy calculates cost.",
      "Account for concurrent requests: reserve a driver atomically and expire stale offers before rematching.",
    ],
    entities: [
      { name: "Rider / Driver", role: "People with profiles, status, and current location." },
      { name: "RideRequest", role: "Captures pickup, destination, and requested ride type." },
      { name: "Trip", role: "Tracks the accepted driver and trip lifecycle." },
      { name: "MatchingService", role: "Ranks eligible drivers by distance and availability." },
      { name: "FarePolicy", role: "Calculates a quote from distance, time, and pricing rules." },
    ],
    decisions: ["Strategy pattern for matching and pricing", "Explicit trip state transitions", "Driver reservation prevents double booking"],
    code: `from dataclasses import dataclass
from enum import Enum, auto
from math import hypot

class TripState(Enum):
    REQUESTED = auto()
    ACCEPTED = auto()
    IN_PROGRESS = auto()
    COMPLETED = auto()

@dataclass
class Driver:
    driver_id: str
    x: float
    y: float
    available: bool = True

@dataclass(frozen=True)
class RideRequest:
    rider_id: str
    pickup_x: float
    pickup_y: float
    destination: str

@dataclass
class Trip:
    request: RideRequest
    driver: Driver
    state: TripState = TripState.ACCEPTED

class MatchingService:
    def match(self, request: RideRequest, drivers: list[Driver]) -> Trip | None:
        available = [driver for driver in drivers if driver.available]
        available.sort(key=lambda d: hypot(d.x - request.pickup_x, d.y - request.pickup_y))
        for driver in available:
            # Recheck availability when reserving in a real concurrent service.
            if driver.available:
                driver.available = False
                return Trip(request, driver)
        return None

class FarePolicy:
    def quote(self, distance_km: float, minutes: int) -> float:
        return round(2.5 + distance_km * 1.4 + minutes * 0.25, 2)`,
  },
];

const tabLabels = ["Approach the problem", "Identify the building blocks", "Write the core code"];
const tabIcons = [<ApproachIcon key="approach" />, <EntitiesIcon key="entities" />, <CodeIcon key="code" />];

function CaseStudyCard({ study, index }) {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <Paper className={`case-card case-card--${study.accent}`} elevation={0}>
      <header className="case-card__header">
        <div className="case-card__title-row">
          <div className="case-card__icon">{study.icon}</div>
          <div className="case-card__heading">
            <div className="case-card__kicker">CASE STUDY {study.number} <span>·</span> {study.category}</div>
            <Typography component="h2" className="case-card__title">{study.title}</Typography>
          </div>
          <span className="case-card__index">{study.number}</span>
        </div>
        <Typography className="case-card__subtitle">{study.subtitle}</Typography>
        <div className="case-card__prompt"><span>DESIGN CHALLENGE</span><p>{study.prompt}</p></div>
      </header>

      <Tabs
        className="case-tabs"
        value={activeTab}
        onChange={(_, value) => setActiveTab(value)}
        variant="fullWidth"
        aria-label={`${study.title} learning steps`}
      >
        {tabLabels.map((label, tabIndex) => (
          <Tab key={label} icon={tabIcons[tabIndex]} iconPosition="start" label={label} />
        ))}
      </Tabs>

      <section className="case-card__content" aria-live="polite">
        {activeTab === 0 && (
          <div className="approach-list">
            {study.approach.map((step, stepIndex) => (
              <article className="approach-step" key={step}>
                <span className="approach-step__number">0{stepIndex + 1}</span>
                <p>{step}</p>
              </article>
            ))}
            <div className="design-decisions"><strong>Design cues</strong>{study.decisions.map((decision) => <Chip key={decision} label={decision} size="small" />)}</div>
          </div>
        )}
        {activeTab === 1 && (
          <div className="entity-list">
            <p className="section-intro">Start with nouns in the requirements, then assign each one a clear responsibility.</p>
            {study.entities.map((entity) => (
              <article className="entity-row" key={entity.name}>
                <div><CheckIcon /><strong>{entity.name}</strong></div><p>{entity.role}</p>
              </article>
            ))}
          </div>
        )}
        {activeTab === 2 && (
          <div className="code-section">
            <div className="code-section__intro"><div><strong>Core domain model</strong><span>Python · illustrative low-level design</span></div><Chip label="STARTER IMPLEMENTATION" size="small" /></div>
            <pre className="case-code"><code>{study.code}</code></pre>
            <p className="code-note">Production systems should add persistence, validation, authorization, error handling, and concurrency controls.</p>
          </div>
        )}
      </section>

      <footer className="case-card__footer">
        <span><CheckIcon /> Learn the model, then extend it</span>
        <Button className="case-next-button" onClick={() => setActiveTab((activeTab + 1) % tabLabels.length)} endIcon={<ArrowIcon />}>
          {activeTab === 2 ? "Review approach" : "Next: " + tabLabels[activeTab + 1].replace("the building blocks", "the building blocks").replace("the problem", "the problem").replace("the core code", "the core code")}
        </Button>
      </footer>
    </Paper>
  );
}

export default function Case() {
  return (
    <Box className="case-studies-page">
      <div className="case-studies-shell">
        <header className="case-studies-hero">
          <div className="case-studies-hero__eyebrow">SYSTEM DESIGN WORKSHOP <span>·</span> LEARN BY BUILDING</div>
          <Typography component="h1" className="case-studies-hero__title">Think it through.<br /><span>Design it well.</span></Typography>
          <Typography className="case-studies-hero__description">Practice turning real-world requirements into clear objects, responsibilities, and working code.</Typography>
          <div className="case-studies-hero__path"><span>01</span> Approach <i /> <span>02</span> Identify <i /> <span>03</span> Implement</div>
        </header>
        <div className="case-studies-grid">
          {studies.map((study, index) => <CaseStudyCard key={study.id} study={study} index={index} />)}
        </div>
        <footer className="case-studies-footer">A good design starts with the requirements—not the class diagram.</footer>
      </div>
    </Box>
  );
}
