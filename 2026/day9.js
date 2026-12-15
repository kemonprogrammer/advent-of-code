import { createInterface } from 'node:readline';
import { stdin as input } from 'node:process';

const rl = createInterface({ input, crlfDelay: Infinity });

const lines = []
for await (const line of rl) {
  lines.push(line)
}

const grid = Array.from({ length: lines.length },)

for (let i = 0; i < grid.length; i++) {
  grid[i] = lines[i].split("")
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
  // console.log()
  // console.log(grid.map(line => line.join('')).join('\n'))
  // console.log()
}

const costs = {
  '|': 2,
  '-': 3,
  'F': 5,
  '7': 7,
  'L': 11,
  'J': 13,
}

console.log(grid.map(line => line.join('')).join('\n'))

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
console.log({ time: calcTime(grid) })
