const raw = `rbvvbgvvvbbgorrbrrgvvbvrbrvbbgobvrbvbboggovvgovorbvvobrrrvgrbbovbvbbvovvgvbbvrgbbobvbrrbogobbobgrbvgbvrrvgvvbvbrovbvboovoovbgbboovoobobobvovogvrobvvvvvvbvrbvbbooroogobrorvobrovovgbvbvbborrrbvrorobvogvvrvbgbbvbrgboobbrgbvbrvbggbogovrvrvrbvbvvvbvogrvbvrvorovbvorobovrvogrvrgbgvvrrbrbvvvbvvovvorrvbvbrvbvogvgvrrggrgrvbgvbbvobrogrbbvrrggobvvvbvvbgbrvgovbbgrbvgrvobvbbbvrgovrvbbvooobrrrrgvvbgooggrvvbvrobvrvbobvbvrorbvoobrbrvvvoooovoggbbborgrgobvgorobvvbvborgvovvrrrgvgvbgobobobvborgrbvovovvvbvgrrbvbggbrvobogovvrvvgvrbvgvobvvbbbrrvrgbvvbovbbgvobvvgbbovrogbogbvgbbbvvvobrbvvbgvvboboggbbrborbbbvbvbobogovvvboovbvbrvovvgbbrroroobobvbgvrgbroogrovbrrrbobvvrobbgogrbrvvbrggvvrogoorvvovbggbovvgvbvrorvbovrvboorbrvbrrborbvovrvbovvvbvbrbrvvgorvbovbvvbgorvvvvbrorvgrovvvrbbbvggobbvobvvbbgbbrbgboogrobrooobbogbgbovovrbvvogrrrvvrbbvvbrovogogobrvgvovbovogbrovbobrobrvvbooovvobbvvgbgboobbrvbbovvbbrvbbbovvbobooovvbobgvvvovvggrvbrbbbvbvbrbogbrgvgovrvbrgvovbrvvvvovovvvvorrbvgogrvbbbrborrvbvvogvv`
let raws = [`roygbv`, `vbgyor`, `vvvvvv`, raw]


const alphabet = 'roygbv'
const map = alphabet.split("").reduce((acc, cur, i) => ({ ...acc, [cur]: i }), {})
const len = alphabet.length

for (let raw of raws) {
  let dist = 0; let remainder = 0;
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i]
    const nextRemainder = map[c];
    const difference = nextRemainder - remainder
    dist += difference
    if (difference <= 0) { dist += len }
    remainder = nextRemainder % len
  }
  console.log({ first: dist })
}



raws = [`vrvbvg`, `groovyyoyo`, `roygbvroygbvroygbv`, raw]

for (let raw of raws) {
  let dist = 0;
  const count = new Array(len).fill(0)
  for (let i = 0; i < raw.length; i++) {
    count[map[raw[i]]]++
  }

  let initialJump = len

  for (let i = count.length; i > 0; i--) {
    if (count[i % len] === 0) {
      initialJump--
      continue
    }
    dist += initialJump + (count[i % len] - 1) * len

    // only jump 6 on initialjump for first character, after that 1 less
    if (i % len === 0) {
      initialJump--;
    }
  }

  console.log({ second: dist })
}
