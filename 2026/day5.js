const alphabet = `[9] [3] [0->4] [/3] [*6] [bksp] [*9] [oct] [1->9]`
const fns = [
  (n) => n * 10 + 9,
  (n) => n * 10 + 3,
  (n) => Number(n.toString().replaceAll('0', '4')),
  (n) => Math.floor(n / 3),
  (n) => n * 6,
  (n) => Math.floor(n / 10),
  (n) => n * 9,
  (n) => Number(n.toString(8)),
  (n) => Number(n.toString().replaceAll('1', '9')),
]
// const fns = [
//   (n) => n * 10 + 9,
//   (n) => n * 9,
//   (n) => Math.floor(n / 2),
//   (n) => Number(n.toString().replaceAll('1', '9')),
//   (n) => Number(n.toString(8)),
//   (n) => Math.floor(n / 10),
// ]

let set = new Set()
for (let i = 0; i < fns.length; i++) {
  for (let g = 0; g < fns.length; g++) {
    for (let h = 0; h < fns.length; h++) {
      set.add(fns[h](fns[g](fns[i](0))))
    }
  }
}

let sum = Array.from(set.values()).reduce((acc, cur) => cur + acc, 0)
console.log({ part1: sum })


const dfs = (num) => {
  const toVisit = [], visited = new Set();

  do {
    visited.add(num)

    for (let fn of fns) {
      const newNum = fn(num)
      if (newNum <= 9999 && !visited.has(newNum) && toVisit.indexOf(newNum) === -1) {
        toVisit.push(newNum)
      }
    }

    num = toVisit.pop()
  } while (num !== undefined)

  return visited
}

set = dfs(0)

sum = Array.from(set.values()).reduce((acc, cur) => cur + acc, 0)
console.log({ part2: sum })

