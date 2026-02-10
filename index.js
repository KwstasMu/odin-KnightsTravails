class Vertex {
  constructor(x, y, dis, path) {
    this.x = x;
    this.y = y;
    this.dis = dis;
    this.path = path;
  }
}

function validMove(x, y, n) {
  return x >= 0 && x < n && y >= 0 && y < n;
}

function knightMoves(start, end, n) {
  const distX = [-2, -1, 1, 2, -2, -1, 1, 2];
  const distY = [-1, -2, -2, -1, 1, 2, 2, 1];

  const queue = [];

  queue.push(new Vertex(start[0], start[1], 0, [[start[0], start[1]]]));

  let curr;
  let x, y;
  let front = 0;

  const visited = Array.from({ length: n }, () => Array(n).fill(false));

  visited[start[0]][start[1]] = true;

  while (front < queue.length) {
    curr = queue[front++];

    if (curr.x === end[0] && curr.y === end[1]) {
      // let result = `You made it in (${curr.dis}) moves! \nHere is your path: \n`;
      // for (let i = 0; i <= curr.moves.length - 1; i++) {
      //   const [x, y] = curr.moves[i];
      //   result += `[${x}, ${y}]\n`;
      // }
      // return result;
      return {moves: curr.dis, path: curr.path}
    }

    for (let i = 0; i < 8; i++) {
      x = curr.x + distX[i];
      y = curr.y + distY[i];

      if (validMove(x, y, n) && !visited[x][y]) {
        visited[x][y] = true;
        queue.push(new Vertex(x, y, curr.dis + 1, [...curr.path, [x, y]]));
      }
    }
  }
  return 'No path found.';
}

const n = 8;
console.log(knightMoves([3, 3], [4, 3], n));
