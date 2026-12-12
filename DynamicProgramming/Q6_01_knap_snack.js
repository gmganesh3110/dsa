function knapSack(W, wt, val, n) {
  // const dp=Array.from({length:n+1},()=>Array(W+1).fill(0));
  let prev = Array(W + 1).fill(0);
  let curr = Array(W + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= W; j++) {
      const exclude = prev[j];
      let include = 0;
      if (wt[i - 1] <= j) {
        include = val[i - 1] + prev[j - wt[i - 1]];
      }
      curr[j] = Math.max(exclude, include);
    }
    prev = curr.slice();
  }
  return curr[W];
}
