class Graph {
  constructor() {
    this.nodes = new Map();
  }

  addEdge(from, to, weight) {
    if (!this.nodes.has(from)) {
      this.nodes.set(from, []);
    }
    if (!this.nodes.has(to)) {
      this.nodes.set(to, []);
    }

    this.nodes.get(from).push({ target: to, cost: weight });
  }

  hasCycle() {
    const seen = new Set();
    const stack = new Set();

    const checkCycle = (node) => {
      seen.add(node);
      stack.add(node);

      const connections = this.nodes.get(node) || [];
      for (const edge of connections) {
        const nextNode = edge.target;

        if (!seen.has(nextNode)) {
          if (checkCycle(nextNode)) {
            return true;
          }
        } else if (stack.has(nextNode)) {
          return true;
        }
      }

      stack.delete(node);
      return false;
    };

    for (const node of this.nodes.keys()) {
      if (!seen.has(node)) {
        if (checkCycle(node)) {
          return true;
        }
      }
    }

    return false;
  }

  shortestPath(start, end) {
    if (!this.nodes.has(start) || !this.nodes.has(end)) {
      return -1;
    }

    const distances = new Map();
    const visited = new Set();
    const queue = [];

    for (const node of this.nodes.keys()) {
      distances.set(node, Infinity);
    }
    distances.set(start, 0);

    queue.push({ node: start, dist: 0 });

    while (queue.length > 0) {
      queue.sort((a, b) => a.dist - b.dist);
      const { node: current, dist: currentDist } = queue.shift();

      if (visited.has(current)) {
        continue;
      }

      visited.add(current);

      if (current === end) {
        return currentDist;
      }

      const neighbors = this.nodes.get(current) || [];
      for (const edge of neighbors) {
        const neighbor = edge.target;
        const weight = edge.cost;

        if (!visited.has(neighbor)) {
          const newDist = currentDist + weight;
          if (newDist < distances.get(neighbor)) {
            distances.set(neighbor, newDist);
            queue.push({ node: neighbor, dist: newDist });
          }
        }
      }
    }

    return distances.get(end) === Infinity ? -1 : distances.get(end);
  }

  getNodes() {
    return Array.from(this.nodes.keys());
  }

  getConnections(node) {
    return this.nodes.get(node) || [];
  }

  showGraph() {
    console.log("Graph:");
    for (const [node, edges] of this.nodes) {
      console.log(
        `${node} -> ${edges.map((e) => `${e.target}(${e.cost})`).join(", ")}`
      );
    }
  }
}

export default Graph;
