import { createInterface } from 'node:readline';
import { stdin as input } from 'node:process';

const rl = createInterface({ input, crlfDelay: Infinity });

const lines = []
for await (const line of rl) {
  lines.push(line)
}

const grid = Array.from({ length: lines.length },)


let obsCount = 0
for (let i = 0; i < grid.length; i++) {
  grid[i] = lines[i].split("")
  obsCount += grid[i].reduce((acc, c) => c === '#' ? acc + 1 : acc, 0)
}

const DIR = ['T', 'B', 'L', 'R']

const offsets = {
  'T': [-1, 0],
  'B': [1, 0],
  'L': [0, -1],
  'R': [0, 1],
}

const revDir = {
  'T': 'B',
  'B': 'T',
  'L': 'R',
  'R': 'L',
}

const mapDir = {
  '#': [],
  '.': ['T', 'B', 'L', 'R'],
  '|': ['T', 'B'],
  '-': ['L', 'R'],
  'F': ['B', 'R'],
  'L': ['T', 'R'],
  '7': ['B', 'L'],
  'J': ['T', 'L'],
}

// because js can't have tuple as obj keys, we create keys as DIR strs, sorted by DIR-order
const mapSym = Object.keys(mapDir).reduce((acc, k) => {
  if (mapDir[k].length === 0) { return acc }
  const dirKey = mapDir[k].toSorted((a, b) => DIR.indexOf(a) - DIR.indexOf(b)).join("")
  acc[dirKey] = k
  return acc
}, {})

const getSym = (dirs) => {
  const dirKey = dirs.toSorted((a, b) => DIR.indexOf(a) - DIR.indexOf(b)).join("")
  return mapSym[dirKey]
}


let found = true;
while (found) {
  found = false
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] !== '.') {
        continue
      }
      if (y === 4 && x === 1) {
        debugger
      }

      let avail = ['T', 'B', 'L', 'R']
      // filter out dirs constrained by borders
      avail = avail.filter(e => (
        (x !== 0 || e !== 'L')
        && (y !== 0 || e !== 'T')
        && (x !== grid[y].length - 1 || e !== 'R')
        && (y !== grid.length - 1 || e !== 'B')
      ))

      const known = []
      avail = avail.filter(dir => {
        const [dy, dx] = offsets[dir]
        const sym = grid[y + dy][x + dx]
        const inter = new Set(mapDir[sym]).intersection(new Set([revDir[dir]]))
        if (inter.size === 0) {
          return false
        }
        if (sym !== '.') {
          known.push(dir)
        }
        return true
      })

      if (known.length === 2) {
        grid[y][x] = getSym(known)
        found = true
      } else if (avail.length === 2) {
        grid[y][x] = getSym(avail)
        found = true
      }

    }
  }
}

const costs = {
  '|': 2,
  '-': 3,
  'F': 5,
  '7': 7,
  'L': 11,
  'J': 13,
}
const mapPretty = {
  '|': '│',
  '-': '─',
  'F': '┌',
  '7': '┐',
  'L': '└',
  'J': '┘',
}

console.log(grid.map(line => line.map(c => mapPretty[c] ?? c).join('')).join('\n'))

const calcTime = (grid) => {

  let sum = 0
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {

      const sym = grid[y][x]
      if (Object.keys(costs).indexOf(sym) === -1) {
        continue
      }
      const factor = 1 + y + x * 1000
      sum += factor * costs[sym]
    }
  }
  return sum
}
console.log({ p1: calcTime(grid) })

class XYStack {
  #stackX;
  #stackY;

  constructor(initialX = [], initialY = []) {
    this.#stackX = [...initialX];
    this.#stackY = [...initialY];
  }

  has(x, y) {
    const indicesX = new Set(
      this.#stackX.map((n, i) => (n === x ? i : -1)).filter((n) => n !== -1)
    );
    const indicesY = new Set(
      this.#stackY.map((n, i) => (n === y ? i : -1)).filter((n) => n !== -1)
    );
    return indicesX.intersection(indicesY).size >= 1;
  }

  push(x, y) {
    if (this.has(x, y)) {
      return;
    }
    this.#stackX.push(x);
    this.#stackY.push(y);
  }

  pop() {
    return [this.#stackX.pop(), this.#stackY.pop()];
  }

  isEmpty() {
    return this.#stackX.length === 0 && this.#stackY.length === 0;
  }
}

for (let y = 0; y < grid.length; y++) {
  for (let x = 0; x < grid[y].length; x++) {
    if (grid[y][x] !== '.') {
      continue
    }
    // if (y === 4 && x === 1) {
    //   debugger
    // }

    const xyStack = new XYStack()

    const [x, y] = pop()

    // filter out dirs constrained by borders
    let avail = ['T', 'B', 'L', 'R'].filter(e => (
      (x !== 0 || e !== 'L')
      && (y !== 0 || e !== 'T')
      && (x !== grid[y].length - 1 || e !== 'R')
      && (y !== grid.length - 1 || e !== 'B')
    ))

    const known = []
    avail = avail.filter(dir => {
      const [dy, dx] = offsets[dir]
      const sym = grid[y + dy][x + dx]
      const inter = new Set(mapDir[sym]).intersection(new Set([revDir[dir]]))
      if (inter.size === 0) {
        return false
      }
      if (sym !== '.') {
        known.push(dir)
      }
      return true
    })

    // assumption: diff will always be 2 elems, because avail is 3 and known is 1, because this is step 2 (filling the grid)
    const diff = Array.from(new Set(avail).difference(new Set(known)))

    if (avail.length !== 3 || known.length !== 1) {
      console.error("Wrong assumption: avail.length === 3 && known.length === 1")
      return
    }

    for (let d of diff) {
      const newKnown = [...known, d]
      const newGrid = structuredClone(grid)
      newGrid[y][x] = getSym(newKnown)

      // push newly connectible neighbor last to guarantee next known (and to dfs instead of bfs)
      const otherD = diff.filter(od => od !== d)[0]
      let [dy, dx] = offsets[otherD]
      xyStack.push(x + dx, y + dy)

      [dy, dx] = offsets[d]
      xyStack.push(x + dx, y + dy)
      dfs(newGrid, xyStack)
    }
  }
}

function dfs(grid, xyStack) {

  while (!xyStack.isEmpty()) {

    const [lx, ly] = xyStack.pop()

    const known = []

    // filter out border directions
    let avail = ['T', 'B', 'L', 'R'].filter(e => (
      (lx !== 0 || e !== 'L')
      && (ly !== 0 || e !== 'T')
      && (lx !== grid[ly].length - 1 || e !== 'R')
      && (ly !== grid.length - 1 || e !== 'B')

    )).filter(dir => {
      // filter out directions not fitting to neighbours
      const [dy, dx] = offsets[dir]
      const sym = grid[ly + dy][lx + dx]
      const inter = new Set(mapDir[sym]).intersection(new Set([revDir[dir]]))
      if (inter.size === 0) {
        return false
      }
      if (sym === '.') {
        xyStack.push(lx + dx, ly + dy)
      } else {
        known.push(dir)
      }
      return true
    })

    if (known.length === 2) {
      // if 2 neighbours point towards us
      grid[ly][lx] = getSym(known)
      found = true

      const loopLength = getLoopLength(lx, ly, grid)
      if (loopLength > 0 && loopLength < Math.pow(grid.length, 2) - obsCount) {
        // if a false loop was created (backtracking)
        return null
      }

    } else if (avail.length === 2) {
      // if only 2 neighbours are left
      grid[ly][lx] = getSym(avail)
      found = true

    } else {
      // if indeterminate, have to guess & recursive descent
      const diff = Array.from(new Set(avail).difference(new Set(known)))

      // assumption: diff will always be 2 elems, because avail is 3 and known is 1
      if (avail.length !== 3 || known.length !== 1) {
        console.error("Wrong assumption: avail.length === 3 && known.length === 1")
        return
      }

      // try both options connecting to '.'
      for (let d of diff) {
        const newKnown = [...known, d]
        const newGrid = structuredClone(grid)
        newGrid[ly][lx] = getSym(newKnown)
        const tryGrid = dfs(newGrid, xyStack)

        // if a closing loop covering the whole grid was found, return it (termination)
        if (tryGrid) {
          return tryGrid
        }
      }
    }

  }
}


function getLoopLength(x, y, grid) {
  let sym = grid[y][x]
  // 1st direction

  const dirs = mapDir[sym]

  let [dY, dX] = offsets[dirs[0]]
  const [endY, endX] = [y + dY][x + dX]

  let prevDir = dirs[1]
  [dY, dX] = offsets[prevDir]
  let [curY, curX] = [y + dY][x + dX]

  let len = 2

  while (curX !== endX && curY !== endY || grid[curY][curX] !== '.') {
    sym = grid[curY][curX]
    const newDir = mapDir[sym].filter(d => d !== revDir[prevDir])

    [dY, dX] = offsets[newDir]
    [curY, curX] = [curY + dY][curX + dX]
    len++
  }

  if (grid[curY][curX] !== '.') {
    return 0
  }
  return len
}
