import React, { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Tooltip, TablePagination, Checkbox, Chip,
  ThemeProvider, createTheme, CssBaseline, Dialog, DialogTitle,
  DialogContent, CircularProgress,
} from "@mui/material";
import {
  Code as CodeIcon, InsertPhoto as DiagramIcon,
  PlayCircle as ExampleIcon, Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon, Close as CloseIcon,
  Search as SearchIcon, Tune as TuneIcon,
} from "@mui/icons-material";
import axios from "axios";
import "./Table.css";

import observerimage from "../../../src/classdiagram/observer.png";
import factoryimage from "../../../src/classdiagram/factory.png";
import abstractimage from "../../../src/classdiagram/abstractfactory.png";
import builder from "../../../src/classdiagram/builder.png";
import prototype from "../../../src/classdiagram/prototype.png";
import singleton from "../../../src/classdiagram/singleton.png";
import adapter from "../../../src/classdiagram/adapter.png";
import bridge from "../../../src/classdiagram/bridge.png";
import composite from "../../../src/classdiagram/composite.png";
import decorator from "../../../src/classdiagram/decorator.png";
import facade from "../../../src/classdiagram/facade.png";
import flyweight from "../../../src/classdiagram/flyweight.png";
import proxy from "../../../src/classdiagram/proxy.png";
import chainofresponsibility from "../../../src/classdiagram/chainofresponsibility.png";
import command from "../../../src/classdiagram/command.png";
import interpreter from "../../../src/classdiagram/interpreter.png";
import iterator from "../../../src/classdiagram/iteratordesign.png";
import mediator from "../../../src/classdiagram/mediator.png";
import memento from "../../../src/classdiagram/memento.png";
import state from "../../../src/classdiagram/state.png";
import strategy from "../../../src/classdiagram/strategy.png";
import template from "../../../src/classdiagram/template.png";
import visitor from "../../../src/classdiagram/visitor.png";
import facimple from "../../../src/implementation/facimple.png";
import absimple from "../../../src/implementation/absimple.png";
import builderpatt from "../../../src/implementation/builderpatt.png";
import protoimple from "../../../src/implementation/protoimple.png";
import singimple from "../../../src/implementation/singimple.png";
import adapimple from "../../../src/implementation/adapimple.png";
import bridgeimple from "../../../src/implementation/bridgeimple.png";
import compimple from "../../../src/implementation/compimple.png";
import decimple from "../../../src/implementation/decimple.png";
import facadeimple from "../../../src/implementation/facadeimple.png";
import flyweightimple from "../../../src/implementation/flyweightimple.png";
import proxyimple from "../../../src/implementation/proxyimple.png";
import chainrepoimple from "../../../src/implementation/chainrepoimple.png";
import commandimple from "../../../src/implementation/commandimple.png";
import interpreterimple from "../../../src/implementation/interpreterimple.png";
import iteratorimple from "../../../src/implementation/iteratorimple.png";
import mediatorimple from "../../../src/implementation/mediatorimple.png";
import mementoimple from "../../../src/implementation/mementoimple.png";
import observerimple from "../../../src/implementation/observerimple.png";
import stateimple from "../../../src/implementation/stateimple.png";
import strategyimple from "../../../src/implementation/strategyimple.png";
import templateimpli from "../../../src/implementation/templateimpli.png";
import visitorimpli from "../../../src/implementation/visitorimpli.png";

const theme = createTheme({
  palette: { primary: { main: "#6845d8" }, secondary: { main: "#087e8b" }, success: { main: "#db7b32" } },
  shape: { borderRadius: 12 },
  typography: { fontFamily: '"DM Sans", sans-serif' },
});

const rows = [
  ["Day1", "Factory", "Creational", "CreationalDesignPattern/FactoryDesignPattern/factorydesignpatt.py", factoryimage, facimple],
  ["Day2", "Abstract Factory", "Creational", "CreationalDesignPattern/AbstractFactory/HouseBuilding.py", abstractimage, absimple],
  ["Day3", "Builder", "Creational", "CreationalDesignPattern/Builder/example3.py", builder, builderpatt],
  ["Day4", "Prototype", "Creational", "CreationalDesignPattern/PrototypeDesignPattern/example1.py", prototype, protoimple],
  ["Day5", "Singleton", "Creational", "CreationalDesignPattern/Singleton/example1.py", singleton, singimple],
  ["Day6", "Adapter", "Structural", "StructuralDesignPattern/Adapter/example3.py", adapter, adapimple],
  ["Day7", "Bridge", "Structural", "StructuralDesignPattern/Bridge/example1.py", bridge, bridgeimple],
  ["Day8", "Composite", "Structural", "StructuralDesignPattern/Composite/example1.py", composite, compimple],
  ["Day9", "Decorator", "Structural", "StructuralDesignPattern/Decorator/example2.py", decorator, decimple],
  ["Day10", "Facade", "Structural", "StructuralDesignPattern/Facade/example1.py", facade, facadeimple],
  ["Day11", "Flyweight", "Structural", "StructuralDesignPattern/Flyweight/example1.py", flyweight, flyweightimple],
  ["Day12", "Proxy", "Structural", "StructuralDesignPattern/Proxy/example1.py", proxy, proxyimple],
  ["Day13", "Chain of Responsibility", "Behavioral", "BehavioralDesignPatterns/ChainOfResponsibility/example1.py", chainofresponsibility, chainrepoimple],
  ["Day14", "Command", "Behavioral", "BehavioralDesignPatterns/CommandDesignPattern/example1.py", command, commandimple],
  ["Day15", "Interpreter", "Behavioral", "BehavioralDesignPatterns/InterpreterDesignPattern/example1.py", interpreter, interpreterimple],
  ["Day16", "Iterator", "Behavioral", "BehavioralDesignPatterns/IteratorDesignPattern/example1.py", iterator, iteratorimple],
  ["Day17", "Mediator", "Behavioral", "BehavioralDesignPatterns/Mediator/example2.py", mediator, mediatorimple],
  ["Day18", "Memento", "Behavioral", "BehavioralDesignPatterns/MementoDesignPattern/example1.py", memento, mementoimple],
  ["Day19", "Observer", "Behavioral", "BehavioralDesignPatterns/ObserverDesignPattern/example3.py", observerimage, observerimple],
  ["Day20", "State", "Behavioral", "BehavioralDesignPatterns/StateDesignPattern/example3.py", state, stateimple],
  ["Day21", "Strategy", "Behavioral", "BehavioralDesignPatterns/StrategyDesignPattern/example1.py", strategy, strategyimple],
  ["Day22", "Template Method", "Behavioral", "BehavioralDesignPatterns/TemplateDesignPattern/example2.py", template, templateimpli],
  ["Day23", "Visitor", "Behavioral", "BehavioralDesignPatterns/VisitorDesignPattern/example1.py", visitor, visitorimpli],
].map(([day, pattern, category, path, diagramLink, exampleLink]) => ({
  day, pattern, category,
  codeLink: `https://raw.githubusercontent.com/shalini47ch/Design-Pattern-Python/main/${path}`,
  diagramLink, exampleLink,
}));

export default function DesignPatternTable() {
  const [page, setPage] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [checkedDays, setCheckedDays] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openExampleModal, setOpenExampleModal] = useState(false);
  const [openDiagram, setOpenDiagram] = useState(false);
  const [openCodeModal, setOpenCodeModal] = useState(false);
  const [currentExample, setCurrentExample] = useState("");
  const [currentDiagram, setCurrentDiagram] = useState("");
  const [codeContent, setCodeContent] = useState("");
  const [loadingCode, setLoadingCode] = useState(false);
  const rowsPerPage = 7;

  useEffect(() => {
    axios.get("https://design-hub-backend-eight.vercel.app/api/checkedDays")
      .then((response) => setCheckedDays(response.data)).catch((error) => console.error("Error fetching checked days", error));
    axios.get("https://design-hub-backend-eight.vercel.app/api/favoritess")
      .then((response) => setFavorites(response.data.map((fav) => fav.pattern))).catch((error) => console.error("Error fetching favorites", error));
  }, []);

  useEffect(() => { setPage(0); }, [activeCategory, search]);

  const filteredRows = rows.filter((row) =>
    (activeCategory === "All" || row.category === activeCategory) &&
    row.pattern.toLowerCase().includes(search.trim().toLowerCase())
  );
  const paginatedRows = filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const completedCount = Object.values(checkedDays).filter(Boolean).length;
  const progress = Math.round((completedCount / rows.length) * 100);

  const handleSelectPattern = async (day, checked) => {
    setCheckedDays((previous) => ({ ...previous, [day]: checked }));
    try { await axios.post("https://design-hub-backend-eight.vercel.app/api/checkedDays", { day, checked }); }
    catch (error) { console.error("Error updating checked day", error); }
  };

  const handleToggleFavorite = async (pattern) => {
    if (favorites.includes(pattern)) return;
    setFavorites((previous) => [...previous, pattern]);
    try { await axios.post("https://design-hub-backend-eight.vercel.app/api/favoritess", { pattern }); }
    catch (error) { console.error("Error adding favorite", error); }
  };

  const handleOpenCode = async (url) => {
    setLoadingCode(true);
    setCodeContent("");
    setOpenCodeModal(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setCodeContent(await response.text());
    } catch (error) {
      console.error("Error loading code", error);
      setCodeContent("Error loading code. Please try again.");
    } finally { setLoadingCode(false); }
  };

  const closeIcon = (onClose) => <IconButton aria-label="Close" onClick={onClose} sx={{ float: "right" }}><CloseIcon /></IconButton>;

  return (
    <ThemeProvider theme={theme}><CssBaseline />
      <main className="patterns-page">
        <section className="patterns-hero">
          <div>
            <div className="patterns-eyebrow">23-DAY GUIDED JOURNEY</div>
            <h1>Design Patterns <span>Journey</span></h1>
            <p>Build your software design instincts, one pattern at a time.</p>
          </div>
          <div className="progress-card">
            <div className="progress-ring" style={{ "--progress": `${progress * 3.6}deg` }}>
              <div><strong>{progress}%</strong><small>complete</small></div>
            </div>
            <div><strong>{completedCount} of 23</strong><small>patterns explored</small></div>
          </div>
        </section>

        <section className="patterns-toolbar">
          <div className="category-tabs" aria-label="Filter patterns">
            {[["All", 23], ["Creational", 5], ["Structural", 7], ["Behavioral", 11]].map(([name, count]) => (
              <button key={name} className={activeCategory === name ? "active" : ""} onClick={() => setActiveCategory(name)}>
                {name}<span>{count}</span>
              </button>
            ))}
          </div>
          <label className="pattern-search"><SearchIcon fontSize="small" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a pattern…" aria-label="Search patterns" />
          </label>
        </section>

        <section className="patterns-card">
          <TableContainer component={Paper} elevation={0}>
            <Table className="patterns-table" aria-label="Design patterns">
              <TableHead><TableRow>
                <TableCell width="46" align="center"><span className="table-mark" /></TableCell>
                <TableCell>Day &amp; pattern</TableCell><TableCell>Category</TableCell>
                <TableCell align="center">Resources</TableCell><TableCell align="center">Favorite</TableCell>
              </TableRow></TableHead>
              <TableBody>
                {paginatedRows.map((row) => (
                  <TableRow key={row.day} className={checkedDays[row.day] ? "completed-row" : ""}>
                    <TableCell align="center"><Checkbox checked={Boolean(checkedDays[row.day])} onChange={(event) => handleSelectPattern(row.day, event.target.checked)} inputProps={{ "aria-label": `Mark ${row.pattern} complete` }} /></TableCell>
                    <TableCell><div className="pattern-name"><span>{row.day.replace("Day", "")}</span><div><strong>{row.pattern}</strong><small>{row.category} design pattern</small></div></div></TableCell>
                    <TableCell><Chip className={`category-chip ${row.category.toLowerCase()}`} label={row.category} size="small" /></TableCell>
                    <TableCell align="center"><div className="resource-actions">
                      <Tooltip title="View code"><IconButton onClick={() => handleOpenCode(row.codeLink)} aria-label={`View ${row.pattern} code`}><CodeIcon /></IconButton></Tooltip>
                      <Tooltip title="View class diagram"><IconButton onClick={() => { setCurrentDiagram(row.diagramLink); setOpenDiagram(true); }} aria-label={`View ${row.pattern} class diagram`}><DiagramIcon /></IconButton></Tooltip>
                      <Tooltip title="View implementation"><IconButton onClick={() => { setCurrentExample(row.exampleLink); setOpenExampleModal(true); }} aria-label={`View ${row.pattern} implementation`}><ExampleIcon /></IconButton></Tooltip>
                    </div></TableCell>
                    <TableCell align="center"><IconButton className={`favorite-button ${favorites.includes(row.pattern) ? "is-favorite" : ""}`} onClick={() => handleToggleFavorite(row.pattern)} aria-label={`Favorite ${row.pattern}`}>
                      {favorites.includes(row.pattern) ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    </IconButton></TableCell>
                  </TableRow>
                ))}
                {paginatedRows.length === 0 && <TableRow><TableCell colSpan={5}><div className="empty-state"><TuneIcon /><strong>No patterns found</strong><span>Try another search or category.</span></div></TableCell></TableRow>}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination component="div" count={filteredRows.length} page={page} onPageChange={(event, newPage) => setPage(newPage)} rowsPerPage={rowsPerPage} rowsPerPageOptions={[]} labelDisplayedRows={({ from, to, count }) => `${from}–${to} of ${count}`} />
        </section>

        <Dialog open={openCodeModal} onClose={() => setOpenCodeModal(false)} maxWidth="md" fullWidth>
          <DialogTitle>Pattern code{closeIcon(() => setOpenCodeModal(false))}</DialogTitle>
          <DialogContent>{loadingCode ? <CircularProgress /> : <pre className="code-modal"><code>{codeContent}</code></pre>}</DialogContent>
        </Dialog>
        <Dialog open={openDiagram} onClose={() => setOpenDiagram(false)} maxWidth="md" fullWidth>
          <DialogTitle>Class diagram{closeIcon(() => setOpenDiagram(false))}</DialogTitle>
          <DialogContent><img className="dialog-image" src={currentDiagram} alt="Class diagram" /></DialogContent>
        </Dialog>
        <Dialog open={openExampleModal} onClose={() => setOpenExampleModal(false)} maxWidth="md" fullWidth>
          <DialogTitle>Real-world implementation{closeIcon(() => setOpenExampleModal(false))}</DialogTitle>
          <DialogContent><iframe className="example-frame" src={currentExample} title="Design pattern implementation" /></DialogContent>
        </Dialog>
      </main>
    </ThemeProvider>
  );
}
