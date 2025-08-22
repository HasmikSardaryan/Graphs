import Graph from "./Graph.js";

const graph = new Graph();

console.log("=== Testing the Graph ===\n");

console.log("Test 1: Simple graph (no cycles)");
graph.addEdge("A", "B", 4);
graph.addEdge("A", "C", 2);
graph.addEdge("B", "D", 3);
graph.addEdge("C", "D", 1);
graph.addEdge("C", "E", 5);
graph.addEdge("D", "E", 2);

graph.showGraph();
console.log(`Has cycle: ${graph.hasCycle()}`);
console.log(`Shortest path from A to E: ${graph.shortestPath("A", "E")}`);
console.log(`Shortest path from A to D: ${graph.shortestPath("A", "D")}`);
console.log();

console.log("Test 2: Graph with cycle");
const cyclicGraph = new Graph();
cyclicGraph.addEdge("A", "B", 1);
cyclicGraph.addEdge("B", "C", 1);
cyclicGraph.addEdge("C", "A", 1); 

cyclicGraph.showGraph();
console.log(`Has cycle: ${cyclicGraph.hasCycle()}`);
console.log(`Shortest path from A to C: ${cyclicGraph.shortestPath("A", "C")}`);
console.log();

console.log("Test 3: Disconnected graph");
const disconnected = new Graph();
disconnected.addEdge("A", "B", 1);
disconnected.addEdge("C", "D", 1);

disconnected.showGraph();
console.log(`Has cycle: ${disconnected.hasCycle()}`);
console.log(
  `Shortest path from A to C: ${disconnected.shortestPath("A", "C")}`
);
console.log(
  `Shortest path from A to B: ${disconnected.shortestPath("A", "B")}`
);
console.log();

console.log("Test 4: Bigger graph");
const bigGraph = new Graph();
bigGraph.addEdge("A", "B", 5);
bigGraph.addEdge("A", "C", 3);
bigGraph.addEdge("B", "C", 2);
bigGraph.addEdge("B", "D", 6);
bigGraph.addEdge("C", "D", 7);
bigGraph.addEdge("C", "E", 4);
bigGraph.addEdge("D", "E", 2);
bigGraph.addEdge("D", "F", 1);
bigGraph.addEdge("E", "F", 3);

bigGraph.showGraph();
console.log(`Has cycle: ${bigGraph.hasCycle()}`);
console.log(`Shortest path from A to F: ${bigGraph.shortestPath("A", "F")}`);
console.log(`Shortest path from A to D: ${bigGraph.shortestPath("A", "D")}`);
console.log(`Shortest path from B to E: ${bigGraph.shortestPath("B", "E")}`);
