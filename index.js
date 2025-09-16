const cell = (location, parent) => {
  return { location, parent };
};

const validMoves = ([x, y], [a, b]) => {
  let res = [];

  if (x <= a && y <= b) {
    res = res.concat([
      [x + 1, y + 2],
      [x + 2, y + 1],
    ]);
  }

  if (x >= a && y >= b) {
    res = res.concat([
      [x - 1, y - 2],
      [x - 2, y - 1],
    ]);
  }

  if (x <= a && y >= b) {
    res = res.concat([
      [x + 1, y - 2],
      [x + 2, y - 1],
    ]);
  }

  if (x >= a && y <= b) {
    res = res.concat([
      [x - 1, y + 2],
      [x - 2, y + 1],
    ]);
  }

  return res.filter(
    (el) => el[0] <= 7 && el[0] >= 0 && el[1] <= 7 && el[1] >= 0
  );
};

const beenHere = (arr, coord) => {
  let res = false;
  for (let el of arr) {
    if (el[0] === coord[0] && el[1] === coord[1]) return true;
  }

  return false;
};

const distance = ([x1, y1], [x2, y2]) => {
  let a = x2 - x1;
  let b = y2 - y1;
  return Math.round(Math.sqrt(a * a + b * b));
};

const knightMoves = (start, end) => {
  let strt = cell(start, null);
  let visited = [];
  let toVisit = [strt];
  let curr = [];

  while (toVisit.length > 0) {
    curr = toVisit.shift();
    if (!beenHere(visited, curr.location)) visited.push(curr);
    if (curr.location[0] == end[0] && curr.location[1] == end[1]) break;
    let valid = validMoves(curr.location, end);
    // console.log(curr, valid);
    for (let el of valid) {
      if (el[0] === end[0] && el[1] === end[1]) {
        let target = cell(el, curr);
        visited.push(target);
        let res = target;
        let ans = [];
        while (res) {
          ans.unshift(res.location);
          res = res.parent;
        }
        console.log(
          `You made it is ${ans.length - 1} moves! Here's your path: `
        );
        return ans;
      }
      toVisit.push(cell(el, curr));
    }
  }
};

const start = cell([0, 0], null);

console.log(knightMoves([3, 3], [4, 3]));
