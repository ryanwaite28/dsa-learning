# Algorithmic Thinking: Data Structures & Algorithm Patterns

> **Goal:** not to memorize 500 problems, but to look at an unfamiliar problem, *diagnose its shape*, and know which tool fits, and why.
> Every problem in an interview is a disguise worn by one of ~19 patterns. This guide teaches you to see through the disguise.

---

## How to use this guide

1. **Answer before you peek.** Socratic questions have answers hidden in `<details>` blocks. Write your guess first. A wrong guess teaches more than a right one.
2. **Rebuild from memory.** After each pattern, close the guide and write the template from scratch.
3. **Solve blind.** For practice problems: 20-minute struggle cap → read a hint → re-solve the next day.
4. **Log it.** Keep a pattern log (template in [Part 4](#part-4--practice-system)). The log is where mastery compounds.

All code is TypeScript (strict mode). Names are unique across the file so it compiles as one unit.

## Table of Contents

- [Part 0 — Algorithmic Thinking & the Diagnostic Framework](#part-0--algorithmic-thinking--the-diagnostic-framework)
- [Part 1 — Data Structures as Trade-offs](#part-1--data-structures-as-trade-offs)
- [Part 2 — The Patterns](#part-2--the-patterns)
  1. [Hash Map / Set](#pattern-1--hash-map--set) · 2. [Two Pointers](#pattern-2--two-pointers) · 3. [Sliding Window](#pattern-3--sliding-window) · 4. [Prefix Sum](#pattern-4--prefix-sum) · 5. [Fast & Slow Pointers](#pattern-5--fast--slow-pointers) · 6. [Linked List Manipulation](#pattern-6--linked-list-manipulation) · 7. [Stack & Monotonic Stack/Deque](#pattern-7--stack--monotonic-stackdeque) · 8. [Binary Search](#pattern-8--binary-search-on-indices-and-on-answers) · 9. [Sorting & Intervals](#pattern-9--sorting--intervals) · 10. [Heap / Top-K](#pattern-10--heap--top-k--two-heaps) · 11. [Tree DFS & BFS](#pattern-11--tree-dfs--bfs) · 12. [Trie](#pattern-12--trie) · 13. [Graphs](#pattern-13--graphs) · 14. [Backtracking](#pattern-14--backtracking) · 15. [Dynamic Programming](#pattern-15--dynamic-programming) · 16. [Greedy](#pattern-16--greedy) · 17. [Bit Manipulation](#pattern-17--bit-manipulation) · 18. [Divide & Conquer / Quickselect](#pattern-18--divide--conquer--quickselect) · 19. [Design Problems](#pattern-19--design-problems-combining-structures)
- [Part 3 — Putting It Together](#part-3--putting-it-together)
- [Part 4 — Practice System](#part-4--practice-system)
- [Appendix — Complexity Cheat Sheet & TS Gotchas](#appendix--complexity-cheat-sheet--ts-gotchas)

---

# Part 0 — Algorithmic Thinking & the Diagnostic Framework

## 0.1 Seven mental moves

Patterns are just named instances of a small set of moves. Learn the moves and you can invent patterns you've never seen.

| # | Move | The question you ask yourself | Patterns that use it |
|---|------|-------------------------------|----------------------|
| 1 | **Trade space for time** | "Am I searching or recomputing something I could have stored?" | Hash map, prefix sum, memoization/DP, trie |
| 2 | **Exploit structure** | "What does sortedness / monotonicity let me *safely discard*?" | Binary search, two pointers, sort + sweep, monotonic stack |
| 3 | **Maintain an invariant** | "What property is true after every step, and how do I restore it?" | Sliding window, heaps, binary search, DP tables, union-find |
| 4 | **Decompose** | "If I had the answer to a smaller version, could I build mine?" | Recursion, tree DFS, divide & conquer, backtracking, DP |
| 5 | **Model as a graph** | "What are the states, and what are the legal moves between them?" | BFS/DFS, topological sort, union-find, Dijkstra |
| 6 | **Commit to the local best (and prove it)** | "Can I show a locally best choice never hurts?" | Greedy |
| 7 | **Work backwards** | "What must be true one step before the goal?" | DP transitions, binary search on the answer, complexity targeting |

## 0.2 The diagnostic loop

Run this loop on **every** problem. It's the real skill; patterns are just what it points to.

```text
1. CLARIFY      Inputs? Outputs? Duplicates? Negatives? Empty? Sorted? Can I mutate input?
2. TARGET       Read constraints → what complexity is allowed? (table in 0.3)
3. BRUTE FORCE  State the naive solution + its complexity. Always. Out loud.
4. BOTTLENECK   Where is the wasted work? What is recomputed, rescanned, or re-sorted?
5. UNLOCK       Which structure/property removes that waste? → match the signal table (0.4)
6. INVARIANT    Write one sentence: "After each step, X is true." Then code.
7. VERIFY       Tiny example → edge cases → trace the code → state final complexity.
```

**Socratic self-interrogation** (ask these in order when stuck):

1. What is the brute force, and what does it repeat?
2. If the input were *sorted*, would this get easier? (→ then sort, or use a heap/BST)
3. If I could *look up* anything in O(1), what would I look up? (→ hash map)
4. Do I only care about the *latest* / *nearest* thing? (→ stack, deque)
5. Does the answer for a big input decompose into answers for smaller inputs? (→ recursion / DP)
6. Is there a yes/no question whose answer flips exactly once as a parameter grows? (→ binary search on the answer)
7. Are there *things* and *relationships*? (→ graph)
8. Am I asked for *all* solutions? (→ backtracking). *Count/best* of overlapping subproblems? (→ DP)

## 0.3 Work backwards from the constraints

The input size `n` quietly tells you the intended algorithm. Roughly 10⁸ simple operations per second is a safe budget.

| Constraint on n | Target complexity | What it suggests |
|-----------------|-------------------|------------------|
| n ≤ 10–12 | O(n!) | Permutations, brute-force backtracking |
| n ≤ 20–25 | O(2ⁿ) | Subsets, bitmask, backtracking |
| n ≤ 100 | O(n³) | Triple loops, Floyd–Warshall, interval DP |
| n ≤ 1,000–5,000 | O(n²) | 2D DP, nested loops, all pairs |
| n ≤ 10⁵–10⁶ | O(n log n) or O(n) | Sort, heap, binary search, hash map, two pointers, sliding window |
| n ≤ 10⁷–10⁸ | O(n) | Single pass, counting, prefix sums |
| n up to 10⁹–10¹⁸ | O(log n) or O(1) | Binary search, math, bit tricks |

**Working backwards drill:** "n = 10⁵ → O(n²) is dead → I get roughly *one pass plus a log factor per element* → what per-element O(log n) or O(1) operation would make that true?" The answer is usually the pattern.

## 0.4 Signal → pattern table (the diagnostic cheat sheet)

| If you see… | Think… |
|-------------|--------|
| "Have I seen this before?", duplicates, count occurrences, pair/complement, group by | **Hash map / set** |
| Sorted array + pair/triplet; palindrome; in-place partition/dedupe; merge two sorted | **Two pointers** |
| Contiguous subarray/substring; longest/shortest satisfying a condition; "at most k" | **Sliding window** |
| Many range-sum queries; subarray sum equals k (negatives allowed) | **Prefix sum (+ hash map)** |
| Linked list cycle / middle / k-th from end; sequence that may loop | **Fast & slow pointers** |
| Reverse/reorder/merge/delete in a linked list | **Pointer rewiring + dummy node** |
| Matching brackets, nested structure, undo; "next greater/smaller element" | **Stack / monotonic stack** |
| Max/min of every window of size k | **Monotonic deque** |
| Sorted input; "find first/last"; "minimum X such that feasible"; "maximize the minimum" | **Binary search (on index or on answer)** |
| Intervals: merge, overlap, schedule, rooms | **Sort + sweep (or heap)** |
| k-th largest/smallest, top-k, merge k sorted, running median, "repeatedly take the best" | **Heap** |
| Tree: depth, path, subtree, ancestor, validate | **DFS recursion (info flows up/down)** |
| Tree: by level, shortest depth | **BFS** |
| Prefix queries, autocomplete, word dictionary on a grid | **Trie** |
| Grid / network / "connected" / "shortest steps" (unweighted) | **BFS / DFS** |
| Dependencies / ordering / "can all tasks finish?" | **Topological sort** |
| Merge groups, "are these connected?", detect cycle in undirected graph | **Union-Find** |
| Shortest path with positive weights | **Dijkstra** |
| Generate *all* combinations / permutations / subsets / valid configurations | **Backtracking** |
| Count ways / min cost / max value / possible? with overlapping subproblems | **Dynamic programming** |
| Intervals / scheduling / "minimum number of…" where a local rule provably works | **Greedy** |
| "Appears once, others twice", subsets of ≤ 20 items, parity, powers of 2 | **Bit manipulation** |
| k-th element in O(n) average; sort by splitting | **Quickselect / divide & conquer** |
| "Design a data structure with O(1) get/put/…" | **Combine structures (hash map + list/heap)** |

> **How patterns relate** (deeper understanding comes from seeing the family tree):
> - Backtracking + memoization = top-down DP.
> - BFS with a heap instead of a queue = Dijkstra.
> - Sliding window fails with negative numbers → fall back to prefix sum + hash map.
> - Tree DFS = backtracking on a decision tree you didn't have to build.
> - Greedy is DP where you can *prove* only one transition matters.
> - Two pointers, sliding window, and binary search are all "discard a part of the search space safely."

---

# Part 1 — Data Structures as Trade-offs

**Socratic opener:** *Every data structure makes some operation cheap. What does it make expensive in return?*

| Structure | Superpower (cheap) | Price (expensive) | Reach for it when… |
|-----------|--------------------|-------------------|--------------------|
| **Array** | Index access O(1), cache-friendly, append O(1) amortized | Insert/delete in middle O(n), search O(n) | Positions matter, size known |
| **Hash map / set** | Insert/lookup/delete O(1) average | No order, extra memory, worst case O(n) | You need *membership*, *counts*, *complements* |
| **Stack (LIFO)** | O(1) push/pop of the *most recent* | No access to the middle | Nesting, undo, "most recent unresolved" |
| **Queue (FIFO)** | O(1) enqueue/dequeue of the *oldest* | No random access | BFS, level order, scheduling |
| **Deque** | O(1) at both ends | — | Sliding window extremes |
| **Heap** | Peek min/max O(1); push/pop O(log n) | Cannot search or iterate sorted | "Repeatedly give me the best" |
| **Balanced BST / sorted structure** | Ordered ops (floor/ceil/range) O(log n) | Slower constants than hash map | You need order *and* dynamic inserts |
| **Linked list** | O(1) splice *given a pointer* | O(n) to find anything | Rewiring, LRU ordering |
| **Trie** | Prefix lookup O(length) | Memory heavy | Prefix/autocomplete/dictionary |
| **Graph (adjacency list)** | Iterate neighbors O(deg) | Edge-exists O(deg) | Sparse relationships |
| **Union-Find** | Merge & connectivity ≈ O(α(n)) | Can't split sets back apart | Dynamic connectivity |

**Q:** You need the *smallest* element of a collection that keeps changing. Array, sorted array, hash map, or heap?

<details>
<summary>Answer</summary>

Heap. Array → O(n) scan each time. Sorted array → O(n) insertion. Hash map → no order at all. Heap → O(log n) update, O(1) peek. *Naming the operation you need most often is how you choose the structure.*

</details>

---

# Part 2 — The Patterns

Shared types used throughout:

```ts
class ListNode {
  constructor(public val: number, public next: ListNode | null = null) {}
}
class TreeNode {
  constructor(
    public val: number,
    public left: TreeNode | null = null,
    public right: TreeNode | null = null,
  ) {}
}
```

---

## Pattern 1 — Hash Map / Set

**Analogy:** A coat check. Instead of walking every rack looking for your coat (scan), you hand over a ticket and go straight to it (lookup).

**Core idea:** Convert a *search* into a *lookup* by spending memory. Whenever the brute force contains an inner loop that is "find the thing that…", ask if you can store the things in advance.

### Think it through

**Q1.** Two Sum: for each `x`, you're hunting for `target - x`. How long does it take to find a value in an unsorted array? What if you could ask "have I already seen it?" instantly?

<details>
<summary>Answer</summary>

Scanning is O(n), giving O(n²) total. A hash map answers "seen it?" in O(1), so the inner loop disappears → O(n). The brute force's inner loop was a *search*; the hash map turns it into a *lookup*.

</details>

**Q2.** In `[3, 3]` with target `6`, why must you check the map *before* inserting the current element?

<details>
<summary>Answer</summary>

If you insert first, `3` finds itself and you'd pair an element with itself. Check first, then insert, so only *earlier* elements can be partners.

</details>

**Q3.** Longest Consecutive Sequence in O(n): a sorted scan is O(n log n). How could you find sequence *starts* without sorting?

<details>
<summary>Answer</summary>

Put everything in a set. `x` is a start iff `x - 1` is **not** in the set. Only expand from starts; each element is then visited at most twice → O(n). Insight: *the hash set gave us a cheap "is my predecessor there?" test*, which replaced sorting.

</details>

### Diagnose
- "Find a pair/complement", "contains duplicate", "first non-repeating", "group by property", "count frequency".
- Brute force has an inner loop that searches for a specific value.

### Template

```ts
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need)!, i]; // check BEFORE insert
    seen.set(nums[i], i);
  }
  return [];
}

function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const s of strs) {
    const key = [...s].sort().join(''); // canonical form = same key for anagrams
    const bucket = groups.get(key);
    if (bucket) bucket.push(s);
    else groups.set(key, [s]);
  }
  return [...groups.values()];
}

function longestConsecutive(nums: number[]): number {
  const set = new Set(nums);
  let best = 0;
  for (const x of set) {
    if (set.has(x - 1)) continue; // not a start
    let len = 1;
    while (set.has(x + len)) len++;
    best = Math.max(best, len);
  }
  return best;
}
```

**Key skill:** *choosing the key.* Anagrams → sorted string. Subarray problems → prefix sum. Grid problems → `"r,c"`. State-space search → serialized state.

### Pitfalls
- Using plain objects for maps with arbitrary keys (prototype keys like `constructor`, numeric key coercion). Prefer `Map`.
- Insert-before-check bugs with duplicates.
- Forgetting that map iteration order is insertion order, which is useful (see LRU) but not *sorted*.

### Practice (easy → hard)
Contains Duplicate · Valid Anagram · Two Sum · Group Anagrams · Top K Frequent Elements · Longest Consecutive Sequence · Subarray Sum Equals K *(Pattern 4)*

---

## Pattern 2 — Two Pointers

**Analogy:** Two people walking toward each other down a hallway, one from each end, looking for a pair that meets a condition. Each step eliminates someone who can't possibly be part of the answer.

**Core idea:** On *ordered* data, one comparison lets you **safely discard** an end without checking every pairing. The proof of the discard is the algorithm.

### Think it through

**Q1.** Sorted array, find two numbers summing to `target`. Pointers at both ends; the current sum is *too big*. Which pointer should move, and why is discarding safe?

<details>
<summary>Answer</summary>

Move `right` left. `a[right]` paired with the *smallest* remaining partner (`a[left]`) is already too big, so it's even bigger with any other remaining partner. `a[right]` can never be in a solution → discard it. Every pointer move is justified by "this element can't pair with anything left." That's the invariant, and it gives O(n) instead of O(n²).

</details>

**Q2.** Container With Most Water: the area is `min(h[l], h[r]) * (r - l)`. Why move the *shorter* wall?

<details>
<summary>Answer</summary>

Width shrinks by 1 on any move. The area is capped by the shorter wall. If you move the *taller* wall, the cap can't improve (still ≤ the shorter wall) while the width drops → strictly worse. Only moving the shorter wall *might* improve the cap. Discard the shorter wall: it's already paired with the widest possible partner.

</details>

**Q3.** What changes when the two pointers move in the *same* direction (read/write pointers)?

<details>
<summary>Answer</summary>

The invariant becomes: "everything before `w` is the finished output; `r` scans ahead." Used for in-place filtering: remove duplicates, move zeroes, remove element.

</details>

### Diagnose
- Sorted (or sortable) + pair/triple/closest sum · palindrome · merge two sorted · partition in place · "O(1) extra space".

### Templates

```ts
// Opposite ends
function twoSumSorted(a: number[], target: number): [number, number] | null {
  let l = 0, r = a.length - 1;
  while (l < r) {
    const s = a[l] + a[r];
    if (s === target) return [l, r];
    if (s < target) l++; else r--;
  }
  return null;
}

// Sort + fix one + two pointers; dedupe by skipping equal neighbors
function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const res: number[][] = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue; // skip duplicate anchors
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s < 0) l++;
      else if (s > 0) r--;
      else {
        res.push([nums[i], nums[l], nums[r]]);
        l++; r--;
        while (l < r && nums[l] === nums[l - 1]) l++; // skip duplicate lefts
      }
    }
  }
  return res;
}

function maxArea(h: number[]): number {
  let l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
    if (h[l] < h[r]) l++; else r--;
  }
  return best;
}

// Same direction: read (r) / write (w)
function removeDuplicates(nums: number[]): number {
  let w = 0;
  for (let r = 0; r < nums.length; r++) {
    if (r === 0 || nums[r] !== nums[w - 1]) nums[w++] = nums[r];
  }
  return w; // new length
}
```

### Pitfalls
- Forgetting to sort first (two pointers needs order).
- `l < r` vs `l <= r`: ask whether a pointer may pair with itself.
- Dedupe logic: skip *after* recording a hit, compare to the previous element.

### Practice
Valid Palindrome · Move Zeroes · Remove Duplicates from Sorted Array · Two Sum II · Sort Colors *(three-way partition)* · 3Sum · Container With Most Water · Trapping Rain Water

---

## Pattern 3 — Sliding Window

**Analogy:** A caterpillar crawling along a branch: the head advances, the tail catches up when the body gets too long. You never re-measure the whole caterpillar.

**Core idea:** For *contiguous* ranges, consecutive windows overlap almost entirely. Update the window incrementally (add one on the right, drop one on the left) instead of recomputing.

### Think it through

**Q1.** Max sum of any subarray of size `k`. When the window slides one step, what changed? How many elements entered and left?

<details>
<summary>Answer</summary>

One entered, one left. So `newSum = oldSum + entering - leaving` → O(1) per step → O(n) total, instead of O(nk).

</details>

**Q2.** Longest substring *without repeating characters*. What's the invariant, and what do you do when the next character breaks it?

<details>
<summary>Answer</summary>

Invariant: "the window `[left, right]` has no duplicates." When `s[right]` is already inside, advance `left` past its previous occurrence (or shrink until valid). Each index enters once and leaves once → O(n) even though there's a nested-looking `while`.

</details>

**Q3.** Why does sliding window break for "subarray sum equals k" when numbers can be **negative**?

<details>
<summary>Answer</summary>

Sliding window needs *monotonicity*: expanding the window must push the quantity in one direction (sum only grows with positives). With negatives, expanding can decrease the sum, so you can't know when to shrink. Switch to **prefix sum + hash map** (Pattern 4).

</details>

### Diagnose
- "Longest/shortest/maximum/minimum **contiguous** subarray/substring such that…", "at most k distinct", "contains all of…", fixed size `k`.
- Condition is *monotonic* as the window grows.

### Templates

```text
LONGEST valid window                      SHORTEST valid window
-------------------------------           -------------------------------
for right in 0..n-1:                      for right in 0..n-1:
    add(a[right])                             add(a[right])
    while window invalid:                     while window valid:
        remove(a[left]); left++                   best = min(best, right-left+1)
    best = max(best, right-left+1)                remove(a[left]); left++
```

```ts
function lengthOfLongestSubstring(s: string): number {
  const last = new Map<string, number>(); // char -> last seen index
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    const prev = last.get(ch);
    if (prev !== undefined && prev >= left) left = prev + 1; // jump past duplicate
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// Shortest subarray with sum >= target (positives only)
function minSubArrayLen(target: number, nums: number[]): number {
  let left = 0, sum = 0, best = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left++];
    }
  }
  return best === Infinity ? 0 : best;
}
```

### Pitfalls
- Negatives or non-monotonic conditions → wrong tool.
- Updating `best` in the wrong place (longest: after restoring validity; shortest: while valid).
- Window state needs a map of counts for "at most k distinct" / "permutation in string" problems; remove keys when count hits 0.

### Practice
Maximum Average Subarray I · Longest Substring Without Repeating Characters · Longest Repeating Character Replacement · Permutation in String · Minimum Size Subarray Sum · Fruit Into Baskets · Minimum Window Substring *(hard)*

---

## Pattern 4 — Prefix Sum

**Analogy:** A car's odometer. The distance between two mile markers is just *reading B − reading A*; you don't re-drive the road.

**Core idea:** Precompute cumulative totals so any range sum becomes a subtraction. Combined with a hash map, it counts subarrays with a target sum even when negatives exist.

### Think it through

**Q1.** You'll answer 10⁵ queries "sum of `a[l..r]`". What do you precompute so each query is O(1)?

<details>
<summary>Answer</summary>

`P[i] = a[0] + … + a[i-1]` with `P[0] = 0`. Then `sum(l..r) = P[r+1] − P[l]`. The `n+1` length with leading 0 removes the `l = 0` special case.

</details>

**Q2.** Subarray Sum Equals K with negatives. As you walk, you hold the running prefix `P`. A subarray ending here sums to `k` iff there's an *earlier* prefix equal to what?

<details>
<summary>Answer</summary>

`P − k`. So store counts of prefixes seen so far in a map and add `count[P − k]`. Seed the map with `{0: 1}` so subarrays starting at index 0 are counted. This is Two Sum again, with prefix sums as the values.

</details>

### Diagnose
- Repeated range-sum queries · "number of subarrays with sum/xor/divisibility…" · 2D region sums · "everything except self" (prefix × suffix).
- Subarray problem **with negatives** where sliding window fails.

### Templates

```ts
class NumArray {
  private prefix: number[] = [0];
  constructor(nums: number[]) {
    for (const x of nums) this.prefix.push(this.prefix[this.prefix.length - 1] + x);
  }
  sumRange(l: number, r: number): number {
    return this.prefix[r + 1] - this.prefix[l];
  }
}

function subarraySum(nums: number[], k: number): number {
  const seen = new Map<number, number>([[0, 1]]); // prefix -> how many times
  let sum = 0, count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}

function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const out = new Array<number>(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) { out[i] = left; left *= nums[i]; }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }
  return out;
}
```

**Variants:** "Contiguous Array" (equal 0s and 1s) → treat 0 as −1, find the longest subarray summing to 0 (store *first index* of each prefix). "Subarray sums divisible by k" → key on `prefix mod k`.

### Pitfalls
- Off-by-one: `P` has length `n+1`.
- Forgetting the `{0: 1}` seed.
- Storing counts vs first-index (counting vs longest).

### Practice
Range Sum Query · Running Sum of 1D Array · Product of Array Except Self · Subarray Sum Equals K · Contiguous Array · Subarray Sums Divisible by K · Range Sum Query 2D

---

## Pattern 5 — Fast & Slow Pointers

**Analogy:** Two runners on a circular track. If the track loops, the faster runner eventually laps the slower one. If it's a straight road, the fast runner just reaches the end.

**Core idea:** Two pointers at different speeds encode information (loops, midpoints, distances) with **O(1) memory**.

### Think it through

**Q1.** Detect a cycle without a visited set. Why *must* a pointer moving 2 steps meet one moving 1 step inside a loop? Could the fast one "jump over" the slow one?

<details>
<summary>Answer</summary>

Inside the loop, the gap between them shrinks by exactly 1 each step (fast gains 1 per iteration). A gap shrinking by 1 must hit 0, so it can't skip over. No cycle → fast hits `null`.

</details>

**Q2.** When `fast` reaches the end of a list, where is `slow`?

<details>
<summary>Answer</summary>

At the middle, because it moved half as far. Useful for splitting lists (merge sort on a list, palindrome check).

</details>

**Q3 (harder).** How do you find where the cycle *starts*?

<details>
<summary>Answer</summary>

Let `a` = distance from head to cycle start, `b` = distance from cycle start to the meeting point, `c` = cycle length. Slow walked `a+b`; fast walked `2(a+b) = a+b+kc` → `a+b = kc` → `a = kc − b`. So walking `a` steps from the meeting point lands on the cycle start. Hence: reset one pointer to head, move both one step at a time, and they meet at the start.

</details>

### Diagnose
- Linked list cycle/middle/palindrome · "find the duplicate number" (array as implicit linked list: `i → nums[i]`) · "happy number" (does the sequence loop?) · k-th from end (fixed gap).

### Templates

```ts
function hasCycle(head: ListNode | null): boolean {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function detectCycle(head: ListNode | null): ListNode | null {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) {
      let p = head;
      while (p !== slow) { p = p!.next; slow = slow!.next; }
      return p;
    }
  }
  return null;
}

function middleNode(head: ListNode | null): ListNode | null {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow!.next; fast = fast.next.next; }
  return slow;
}
```

### Pitfalls
- Null checks: loop on `fast && fast.next`.
- Even-length lists: this returns the *second* middle; shift start if you need the first.

### Practice
Linked List Cycle · Middle of the Linked List · Happy Number · Linked List Cycle II · Find the Duplicate Number · Palindrome Linked List

---

## Pattern 6 — Linked List Manipulation

**Analogy:** Reversing a train by uncoupling each car and recoupling it facing backward. You must hold on to the next car *before* you uncouple, or you lose the rest of the train.

**Core idea:** Pointer surgery. The two disciplines are **save before you overwrite** and **use a dummy head** so the "head might change" case disappears.

### Think it through

**Q1.** When you set `cur.next = prev`, what information did you just destroy? So what must you do first?

<details>
<summary>Answer</summary>

You lost the only reference to the rest of the list. Save `next = cur.next` first. The reversal loop is: **save → flip → advance prev → advance cur**.

</details>

**Q2.** Why do so many list solutions start with `const dummy = new ListNode(0, head)`?

<details>
<summary>Answer</summary>

Without it, inserting/deleting at the head is a special case. A dummy node means "there is always a node before the first real one," so the general rewiring code works everywhere. Return `dummy.next`.

</details>

**Q3.** Remove the n-th node from the end in one pass. How do you know where "n from the end" is without knowing the length?

<details>
<summary>Answer</summary>

Give `fast` an n-step head start. When `fast` hits the end, `slow` is exactly n behind it. Start both at the dummy so `slow` stops at the node *before* the one to delete.

</details>

### Templates

```ts
function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null, cur = head;
  while (cur) {
    const next = cur.next; // 1. save
    cur.next = prev;       // 2. flip
    prev = cur;            // 3. advance prev
    cur = next;            // 4. advance cur
  }
  return prev;
}

function mergeTwoLists(a: ListNode | null, b: ListNode | null): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next!;
  }
  tail.next = a ?? b; // attach the leftover
  return dummy.next;
}

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode | null = dummy, slow: ListNode = dummy;
  for (let i = 0; i < n; i++) fast = fast!.next;
  while (fast!.next) { fast = fast!.next; slow = slow.next!; }
  slow.next = slow.next!.next;
  return dummy.next;
}
```

**Tip:** Draw boxes and arrows, and update the drawing after *every line*. Linked list bugs are almost always an ordering mistake you can see on paper.

### Practice
Reverse Linked List · Merge Two Sorted Lists · Remove Nth Node From End · Add Two Numbers · Reorder List *(middle + reverse + merge)* · Merge k Sorted Lists *(Pattern 10)* · Reverse Nodes in k-Group

---

## Pattern 7 — Stack & Monotonic Stack/Deque

**Analogy (stack):** A stack of plates, or your browser's back button: the most recent unfinished thing is the first to be dealt with.
**Analogy (monotonic stack):** People waiting in line for "someone taller to arrive." When a taller person shows up, everyone shorter *in front of them* is answered and leaves. The people still waiting are always in decreasing height order.

**Core idea:** When the answer for the current element depends on the **most recent unresolved** item, a stack holds exactly the unresolved ones.

### Think it through

**Q1.** Valid Parentheses: when you meet `)`, which `(` must it match? What structure gives you "the most recent unmatched"?

<details>
<summary>Answer</summary>

The most recently opened one that's still unmatched, which is LIFO → stack. Push openers; on a closer, pop and compare.

</details>

**Q2.** Daily Temperatures ("days until a warmer day"). At any moment, which days are still *waiting* for a warmer one? What do you know about their temperatures, and who gets answered when a new day arrives?

<details>
<summary>Answer</summary>

The waiting days form a **non-increasing** sequence of temperatures (otherwise a later, warmer one would have already resolved an earlier, cooler one). A new warm day pops every cooler day on top, answering them all. Each index is pushed and popped once → O(n). Store **indices**, not values, so you can compute distances.

</details>

**Q3.** Sliding Window Maximum: why a deque of *indices in decreasing value order*?

<details>
<summary>Answer</summary>

If a new element is larger than elements at the back, those older smaller elements can **never** be the max while the newer one is in the window, so evict them from the back. The front is the current max; evict from the front when its index leaves the window. O(n) total.

</details>

### Diagnose
- Brackets, nested decoding, expression evaluation, undo, DFS without recursion.
- "Next greater/smaller element", "previous smaller", stock span, histogram rectangles, "remove k digits."
- Window max/min → monotonic **deque**.

### Templates

```ts
function isValid(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}

// Monotonic (decreasing) stack of INDICES
function dailyTemperatures(t: number[]): number[] {
  const res = new Array<number>(t.length).fill(0);
  const stack: number[] = [];
  for (let i = 0; i < t.length; i++) {
    while (stack.length && t[i] > t[stack[stack.length - 1]]) {
      const j = stack.pop()!;
      res[j] = i - j; // j was waiting; i is its answer
    }
    stack.push(i);
  }
  return res;
}

// Monotonic deque (indices; values decreasing). `head` avoids O(n) Array.shift.
function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = [];
  let head = 0;
  const res: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[head] <= i - k) head++; // front fell out of the window
    if (i >= k - 1) res.push(nums[dq[head]]);
  }
  return res;
}
```

**Recipe for monotonic stacks:** decide (a) *what are you waiting for* (greater? smaller?), (b) store indices, (c) pop while the new element resolves the top, (d) push. "Next greater" → decreasing stack; "next smaller" → increasing stack.

### Pitfalls
- Popping from an empty stack: guard with `length` checks.
- Storing values when you need indices (distances/widths).
- `Array.shift()` as a queue is O(n); use a head index.

### Practice
Valid Parentheses · Min Stack · Evaluate Reverse Polish Notation · Daily Temperatures · Next Greater Element · Decode String · Largest Rectangle in Histogram · Sliding Window Maximum

---

## Pattern 8 — Binary Search (on indices *and on answers*)

**Analogy:** The number-guessing game: "higher/lower" lets you halve the range each time. The deeper truth: binary search isn't about arrays; it's about a **monotonic yes/no question**, a boundary between `F F F F T T T T`.

**Core idea:** If a predicate flips from false to true exactly once, you can find the flip in O(log n), even when there is no array at all.

### Think it through

**Q1.** What must be true of the data for one comparison to let you throw away half?

<details>
<summary>Answer</summary>

There's an ordering such that, for the midpoint, you can tell *which side contains the answer*. Sorted arrays are the classic case, but any **monotonic predicate** works.

</details>

**Q2.** Koko eats bananas at speed `k` per hour and must finish all piles within `h` hours. The piles aren't sorted. What *is* monotonic?

<details>
<summary>Answer</summary>

"Can Koko finish at speed `k`?" If yes at `k`, then yes at any faster speed. So the answers look like `F F F T T T`; binary search on `k` in `[1, max(pile)]` for the first `T`. **Whenever you see "minimum X such that feasible" or "maximize the minimum", ask if feasibility is monotonic in X.** Checking feasibility is usually an O(n) greedy/simulation, so total O(n log range).

</details>

**Q3.** In a rotated sorted array, why can you still halve the search space?

<details>
<summary>Answer</summary>

At least one half around `mid` is always properly sorted. Identify the sorted half, check whether the target lies within its bounds, and keep that half or the other.

</details>

### Diagnose
- Sorted input · "find first/last position" · "minimum capacity/speed/time such that…" · "maximize the minimum distance" · "peak element" · O(log n) required.

### Template: "find the first true" (the one loop to rule them all)

```text
Invariant: the answer lies in [lo, hi]. hi may be a sentinel "true" slot.
lo = smallest candidate, hi = largest candidate (or n as a sentinel)
while lo < hi:
    mid = lo + (hi - lo) / 2
    if pred(mid): hi = mid        // mid could be the answer: keep it
    else:         lo = mid + 1    // mid is definitely not: drop it
return lo
```

```ts
function lowerBound(a: number[], target: number): number {
  // first index with a[i] >= target; a.length if none
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (a[mid] >= target) hi = mid; else lo = mid + 1;
  }
  return lo;
}

function minEatingSpeed(piles: number[], h: number): number {
  const canFinish = (k: number) =>
    piles.reduce((hours, p) => hours + Math.ceil(p / k), 0) <= h;
  let lo = 1, hi = piles.reduce((a, b) => Math.max(a, b), 0);
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (canFinish(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
}

function searchRotated(nums: number[], target: number): number {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) { // left half sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;
    } else {                      // right half sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;
    }
  }
  return -1;
}
```

**"Last true"** → search for the first `true` of the opposite predicate and subtract 1, or use `mid = lo + ((hi - lo + 1) >> 1)` with `lo = mid` / `hi = mid - 1` (round *up* to avoid an infinite loop).

### Pitfalls
- Infinite loops: `lo = mid` with floor-mid. If you keep `mid`, use `hi = mid`; if you drop it, use `lo = mid + 1`.
- Non-monotonic predicate → binary search silently returns garbage.
- Wrong bounds for answer-space search (is the answer always ≥ 1? ≤ sum?).
- `lo <= hi` vs `lo < hi` loops each need their own invariant. Pick one style and stick to it.

### Practice
Binary Search · Search Insert Position · First and Last Position of Element · Find Minimum in Rotated Sorted Array · Search in Rotated Sorted Array · Koko Eating Bananas · Capacity to Ship Packages · Split Array Largest Sum · Median of Two Sorted Arrays *(hard)*

---

## Pattern 9 — Sorting & Intervals

**Analogy:** Calendar double-bookings. If you sort meetings by start time, a conflict can only be with the *neighbor before it*, not with some random meeting across the day.

**Core idea:** Sorting is O(n log n) preprocessing that often turns a global problem into a local one. If your target complexity allows n log n, "what if I sort it first?" is the most productive question in interviews.

### Think it through

**Q1.** Merge Intervals: after sorting by start, what's the *only* interval the next one can overlap with?

<details>
<summary>Answer</summary>

The last interval in the merged result. Sorted by start, any earlier merged interval ends before the last one begins (otherwise it would have been merged), so compare to the last only → one pass.

</details>

**Q2.** Minimum meeting rooms: you need the maximum number of *simultaneous* meetings. Which events actually change that count, and in what order do you process them?

<details>
<summary>Answer</summary>

Only starts (+1) and ends (−1) change it. Sort starts and ends separately; sweep: if the next start is before the earliest remaining end, you need another room; otherwise a room frees up. The max concurrency is the answer. (A min-heap of end times is the equivalent alternative.)

</details>

### Templates

```ts
function mergeIntervals(intervals: number[][]): number[][] {
  intervals.sort((a, b) => a[0] - b[0]); // ALWAYS pass a comparator in JS
  const res: number[][] = [];
  for (const [s, e] of intervals) {
    const last = res[res.length - 1];
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else res.push([s, e]);
  }
  return res;
}

function minMeetingRooms(intervals: number[][]): number {
  const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
  const ends = intervals.map(i => i[1]).sort((a, b) => a - b);
  let rooms = 0, e = 0;
  for (let s = 0; s < starts.length; s++) {
    if (starts[s] < ends[e]) rooms++; // overlaps the earliest-ending meeting
    else e++;                          // reuse that room
  }
  return rooms;
}
```

**Which sort key?** Merge/insert → sort by **start**. Maximize non-overlapping count (greedy) → sort by **end** (Pattern 16). Always ask: "what ordering makes conflicts adjacent?"

### Pitfalls
- JS `sort()` without a comparator sorts **lexicographically** (`[10, 2, 1]` → `[1, 10, 2]`).
- Touching intervals (`[1,2]`, `[2,3]`): decide whether `<` or `<=` counts as overlap. Ask the interviewer.
- Mutating input while sorting; copy if the caller still needs the original.

### Practice
Meeting Rooms · Merge Intervals · Insert Interval · Non-overlapping Intervals · Meeting Rooms II · Employee Free Time · Car Pooling *(difference array)*

---

## Pattern 10 — Heap / Top-K / Two Heaps

**Analogy:** Hospital triage. You don't sort every patient; you just need to always know who's most urgent. For **Top-K**, picture a club with K spots and a bouncer: when someone better arrives, the *weakest current member* gets bounced.

**Core idea:** A heap gives O(log n) insert and O(1) peek of the min (or max) with no full sort.

### Think it through

**Q1.** Find the K *largest* of n numbers. Do you need a fully sorted list? What must you be able to find and evict quickly if you only keep the K best so far?

<details>
<summary>Answer</summary>

No. Keep the K best seen; each new item either displaces the **weakest of the K** or is ignored. You need fast access to the minimum of the kept set → a **min-heap of size K** (surprising: min-heap for the K *largest*). Cost O(n log K) vs O(n log n).

</details>

**Q2.** Running median of a stream. If you could split the data into a lower half and an upper half, where is the median?

<details>
<summary>Answer</summary>

At the boundary. Keep a **max-heap** for the lower half and a **min-heap** for the upper half, balanced in size (differ by at most 1). Median = top of the larger heap, or the average of both tops. Each insert is O(log n).

</details>

**Q3.** Merge K sorted lists. At any moment, which elements could be the next output?

<details>
<summary>Answer</summary>

Only the *current head* of each list. Keep those K heads in a min-heap; pop the smallest, push that list's next node. O(N log K).

</details>

### Diagnose
- "k-th largest/smallest", "top k frequent", "k closest", "merge k sorted", "running median", "schedule by priority", "repeatedly take the min/max" · also the engine inside Dijkstra.

### Template (JS has no built-in heap, so know how to write one)

```ts
class Heap<T> {
  private a: T[] = [];
  /** less(x, y) === true means x has HIGHER priority (comes out first). */
  constructor(private less: (x: T, y: T) => boolean) {}
  get size(): number { return this.a.length; }
  peek(): T | undefined { return this.a[0]; }
  push(v: T): void {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): T | undefined {
    const a = this.a;
    if (a.length === 0) return undefined;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && this.less(a[l], a[m])) m = l;
        if (r < a.length && this.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

function findKthLargest(nums: number[], k: number): number {
  const h = new Heap<number>((a, b) => a < b); // min-heap
  for (const x of nums) {
    h.push(x);
    if (h.size > k) h.pop(); // evict the weakest
  }
  return h.peek()!;
}

class MedianFinder {
  private lo = new Heap<number>((a, b) => a > b); // max-heap: lower half
  private hi = new Heap<number>((a, b) => a < b); // min-heap: upper half
  addNum(x: number): void {
    this.lo.push(x);
    this.hi.push(this.lo.pop()!);                       // keep every lo <= every hi
    if (this.hi.size > this.lo.size) this.lo.push(this.hi.pop()!); // rebalance
  }
  findMedian(): number {
    return this.lo.size > this.hi.size
      ? this.lo.peek()!
      : (this.lo.peek()! + this.hi.peek()!) / 2;
  }
}
```

**Heap vs alternatives for k-th element:** sort O(n log n) · heap O(n log k) · quickselect O(n) average ([Pattern 18](#pattern-18--divide--conquer--quickselect)). Mention all three in an interview.

### Pitfalls
- Using a max-heap for "K largest" (it should be a **min**-heap of size K).
- Comparator direction errors; write a one-line comment on what `less` means.
- Heap doesn't support efficient arbitrary removal; use lazy deletion (skip stale entries on pop).

### Practice
Kth Largest Element in an Array · Last Stone Weight · Top K Frequent Elements · K Closest Points to Origin · Task Scheduler · Merge k Sorted Lists · Find Median from Data Stream · Sliding Window Median *(hard)*

---

## Pattern 11 — Tree DFS & BFS

**Analogy (DFS):** A manager who delegates. Each node asks its children for their answers, combines them, and reports upward. You trust that the subordinates did their job (the **recursive leap of faith**).
**Analogy (BFS):** Ripples in a pond: everything at distance 1, then distance 2, …

**Core idea:** A tree is a recursive structure: *a node plus smaller trees.* Solve each node assuming the recursive calls work.

### Think it through

**Q1.** The one question for any tree-recursion problem: *"If I magically knew the answer for the left subtree and the right subtree, how would I compute the answer for this node?"* Apply it to tree height.

<details>
<summary>Answer</summary>

`height(node) = 1 + max(height(left), height(right))`, with `height(null) = 0`. Write the base case (null), write the combine step, and you're done. Every tree problem is "base case + combine."

</details>

**Q2.** Diameter of a binary tree (longest path between any two nodes). The best path may pass *through* a node using both children, but a parent can only extend *one* branch of it. So what does the function return vs what does it record?

<details>
<summary>Answer</summary>

It **returns** the height (single-branch length, what the parent can use) but **records** `left + right` into a global best (the path *through* this node). Core insight: *the return value is not necessarily the answer; it's what the parent needs.* Same trick: Maximum Path Sum, Longest Univalue Path.

</details>

**Q3.** Validate a BST: why does comparing each node to only its direct children fail, and what information must flow *down* the recursion?

<details>
<summary>Answer</summary>

A node deep in the left subtree must be less than **every ancestor** it's left of, not just its parent. Pass `(lo, hi)` bounds down: going left sets `hi = node.val`, going right sets `lo = node.val`. Info flows **down** as parameters (constraints), **up** as return values (results). Decide which direction each piece of information flows.

</details>

**Q4.** When is BFS the right tool for trees?

<details>
<summary>Answer</summary>

When the answer depends on **levels/depth order** (level-order output, right-side view, minimum depth: first leaf found wins). BFS visits nodes in increasing distance from the root.

</details>

### Diagnose
- DFS: depth, balance, path sums, LCA, subtree comparison, serialization, validation.
- BFS: level order, zigzag, right-side view, shortest/minimum depth.
- BST: inorder is **sorted**; search/insert O(h); k-th smallest = k-th in inorder.
- Traversal choice: **preorder** (copy/serialize, parent before child), **inorder** (sorted order in BST), **postorder** (children before parent: compute from subtrees, delete).

### Templates

```ts
function maxDepth(root: TreeNode | null): number {
  return root ? 1 + Math.max(maxDepth(root.left), maxDepth(root.right)) : 0;
}

function diameterOfBinaryTree(root: TreeNode | null): number {
  let best = 0;
  const height = (n: TreeNode | null): number => {
    if (!n) return 0;
    const l = height(n.left), r = height(n.right);
    best = Math.max(best, l + r);  // best path THROUGH this node
    return 1 + Math.max(l, r);     // what the PARENT can use
  };
  height(root);
  return best;
}

function isValidBST(root: TreeNode | null, lo = -Infinity, hi = Infinity): boolean {
  if (!root) return true;
  if (root.val <= lo || root.val >= hi) return false;
  return isValidBST(root.left, lo, root.val) && isValidBST(root.right, root.val, hi);
}

function lowestCommonAncestor(
  root: TreeNode | null, p: TreeNode, q: TreeNode,
): TreeNode | null {
  if (!root || root === p || root === q) return root;
  const l = lowestCommonAncestor(root.left, p, q);
  const r = lowestCommonAncestor(root.right, p, q);
  return l && r ? root : (l ?? r); // found on both sides → this node is the split point
}

function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];
  const res: number[][] = [];
  let level: TreeNode[] = [root];
  while (level.length) {
    res.push(level.map(n => n.val));
    const next: TreeNode[] = [];
    for (const n of level) {
      if (n.left) next.push(n.left);
      if (n.right) next.push(n.right);
    }
    level = next;
  }
  return res;
}
```

### Pitfalls
- Missing the `null` base case.
- Using the return value as the answer when the answer is a *global* (diameter, max path sum).
- Negative node values in path-sum problems (can't prune on `sum > target`).
- Skewed trees → recursion depth O(n); mention iterative DFS (explicit stack) if depth could be ~10⁵.

### Practice
Maximum Depth · Invert Binary Tree · Same Tree · Subtree of Another Tree · Level Order Traversal · Validate BST · Lowest Common Ancestor · Kth Smallest in BST · Diameter of Binary Tree · Binary Tree Maximum Path Sum · Serialize and Deserialize Binary Tree

---

## Pattern 12 — Trie

**Analogy:** A phone's autocomplete or a printed dictionary where you flip letter by letter. All words starting with `pre` share the same first three steps; the common prefix is stored *once*.

**Core idea:** A tree where each edge is a character. Prefix queries cost O(length of the prefix), regardless of how many words are stored.

### Think it through

**Q1.** You have 100k words and many queries "is there any word starting with `pre`?" A hash set answers "is this exact word present?" Why does it fall short, and what shares the prefix work?

<details>
<summary>Answer</summary>

A set can't answer prefix questions without scanning all words. A trie walks one node per character; if the walk survives, the prefix exists. Also, **Word Search II** prunes: while DFS-ing a grid, stop the moment the current path isn't a prefix of any word.

</details>

### Template

```ts
class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}

class Trie {
  private root = new TrieNode();

  insert(word: string): void {
    let node = this.root;
    for (const ch of word) {
      let next = node.children.get(ch);
      if (!next) { next = new TrieNode(); node.children.set(ch, next); }
      node = next;
    }
    node.isEnd = true;
  }

  private walk(s: string): TrieNode | null {
    let node = this.root;
    for (const ch of s) {
      const next = node.children.get(ch);
      if (!next) return null;
      node = next;
    }
    return node;
  }

  search(word: string): boolean { return this.walk(word)?.isEnd ?? false; }
  startsWith(prefix: string): boolean { return this.walk(prefix) !== null; }
}
```

### Pitfalls
- Confusing "prefix exists" with "word exists" (`isEnd`).
- For fixed small alphabets, `children` as a 26-array is faster; `Map` is simpler and handles any charset.

### Practice
Implement Trie · Design Add and Search Words (`.` wildcard → DFS over children) · Replace Words · Longest Word in Dictionary · Word Search II

---

## Pattern 13 — Graphs

**Mental model:** A graph is **things + relationships**. Grids, dependency lists, social networks, word transformations, and game states are all graphs. Modeling is half the problem.

**Always ask:** *What are the nodes? What are the edges? Directed? Weighted? And what am I being asked: reachability, shortest path, ordering, components, or cycle?*

| Question | Tool |
|----------|------|
| Reachable? Count components? Flood fill? | DFS or BFS |
| Shortest path, **unweighted** | **BFS** |
| Shortest path, non-negative weights | **Dijkstra** |
| Shortest path, negative weights | Bellman–Ford |
| Ordering with dependencies / detect cycle in directed graph | **Topological sort** |
| Dynamic connectivity / cycle in undirected graph / merge groups | **Union-Find** |
| Minimum spanning tree | Kruskal (Union-Find) / Prim (heap) |

### 13a. DFS & BFS (grids and state spaces)

**Analogy:** DFS = exploring a maze with a ball of string: go deep, backtrack at dead ends. BFS = ripples in a pond → *first time you reach a node is via the fewest edges*.

**Q1.** Why does BFS guarantee the shortest path in an unweighted graph, and when should you mark a node visited, on enqueue or on dequeue?

<details>
<summary>Answer</summary>

BFS processes nodes in nondecreasing distance, so the first arrival is the shortest. Mark visited **when enqueueing**: marking on dequeue lets the same node be enqueued many times (wasted work, sometimes exponential blowup).

</details>

**Q2.** Word Ladder has no explicit graph. What's the graph?

<details>
<summary>Answer</summary>

Nodes = words; edges = words differing by one letter. **Any "minimum number of steps/moves/operations" problem is BFS over a state space** (also: sliding puzzles, lock combinations, knight moves).

</details>

```ts
// Grid DFS: count connected components ("islands")
function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;
  const R = grid.length, C = grid[0].length;
  let count = 0;
  const dfs = (r: number, c: number): void => {
    if (r < 0 || c < 0 || r >= R || c >= C || grid[r][c] !== '1') return;
    grid[r][c] = '0'; // mark visited by sinking the land
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  };
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++)
      if (grid[r][c] === '1') { count++; dfs(r, c); }
  return count;
}

// Grid BFS: shortest path (8 directions)
function shortestPathBinaryMatrix(grid: number[][]): number {
  const n = grid.length;
  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;
  const q: [number, number, number][] = [[0, 0, 1]]; // row, col, distance
  grid[0][0] = 1; // visited on ENQUEUE
  let head = 0;
  while (head < q.length) {
    const [r, c, d] = q[head++];
    if (r === n - 1 && c === n - 1) return d;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && grid[nr][nc] === 0) {
          grid[nr][nc] = 1;
          q.push([nr, nc, d + 1]);
        }
      }
    }
  }
  return -1;
}
```

**Multi-source BFS** (Rotting Oranges, 01 Matrix, Walls and Gates): enqueue *all* sources at distance 0, then run normal BFS.

### 13b. Topological sort (dependencies)

**Analogy:** Getting dressed: socks before shoes. If A must precede B, add edge A→B; a valid order exists iff there's **no cycle**.

**Q.** Which nodes can safely go first?

<details>
<summary>Answer</summary>

Those with **in-degree 0** (no unmet prerequisites). Take one, "complete" it (decrement its neighbors' in-degrees), repeat (Kahn's algorithm). If you can't process every node, a cycle exists.

</details>

```ts
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  const indeg = new Array<number>(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    indeg[course]++;
  }
  const q: number[] = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  let head = 0, done = 0;
  while (head < q.length) {
    const u = q[head++];
    done++;
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return done === numCourses; // false ⇒ cycle
}
```

### 13c. Union-Find (Disjoint Set Union)

**Analogy:** Friend groups at a party, each with a leader. "Are A and B friends?" = do they share a leader? "Merge" = the two leaders shake hands.

**Q.** Why is Union-Find better than BFS/DFS for "edges arrive one at a time; are X and Y connected now?"

<details>
<summary>Answer</summary>

BFS/DFS must re-traverse after every new edge. Union-Find maintains components incrementally at near-O(1) per operation (path compression + union by size). `union` returning `false` means the two were already connected → the new edge closes a **cycle** (Redundant Connection).

</details>

```ts
class DSU {
  private parent: number[];
  private size: number[];
  count: number; // number of components

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array<number>(n).fill(1);
    this.count = n;
  }
  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]]; // path halving
      x = this.parent[x];
    }
    return x;
  }
  union(a: number, b: number): boolean {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;                       // already connected
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.count--;
    return true;
  }
}
```

### 13d. Dijkstra (weighted shortest path)

**Analogy:** BFS, but ripples travel at different speeds. Replace the queue with a **min-heap keyed by distance**, so you always expand the closest unsettled node. Valid only for **non-negative** weights.

```ts
function dijkstra(n: number, edges: [number, number, number][], src: number): number[] {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]); // directed; push both ways if undirected
  const dist = new Array<number>(n).fill(Infinity);
  dist[src] = 0;
  const pq = new Heap<[number, number]>((a, b) => a[0] < b[0]); // [dist, node]
  pq.push([0, src]);
  while (pq.size) {
    const [d, u] = pq.pop()!;
    if (d > dist[u]) continue; // stale entry (lazy deletion)
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.push([dist[v], v]);
      }
    }
  }
  return dist;
}
```

### Pitfalls
- Forgetting `visited` → infinite loops on cycles.
- Marking visited on dequeue in BFS.
- Directed vs undirected: add edges in both directions if undirected.
- Disconnected graphs: loop over *all* start nodes.
- Grid bounds before indexing.
- Recursive DFS on huge grids can overflow the stack: use an explicit stack.

### Practice
Number of Islands · Flood Fill · Clone Graph · Rotting Oranges · Pacific Atlantic Water Flow · Course Schedule I/II · Number of Connected Components · Redundant Connection · Word Ladder · Network Delay Time · Cheapest Flights Within K Stops · Alien Dictionary

---

## Pattern 14 — Backtracking

**Analogy:** Exploring a maze with chalk: pick a path, mark it, and if you hit a dead end, erase the mark and try the next branch. Or building a combination-lock code one digit at a time, abandoning a prefix the moment it can't work.

**Core idea:** Systematically build candidates one decision at a time, and **prune** the moment a partial candidate can't lead to a solution.

### Think it through

**Q1.** Generate all subsets of `[1,2,3]`. At each element, how many choices? What does the "decision tree" look like and how many leaves?

<details>
<summary>Answer</summary>

Two choices per element (include / exclude) → a binary tree of depth n → 2ⁿ subsets. Time is O(n·2ⁿ) because each subset costs O(n) to copy. You can't beat that, since the output itself is that big.

</details>

**Q2.** Every backtracking problem answers three questions. What are they?

<details>
<summary>Answer</summary>

1. **Choices**: what can I pick at this step?
2. **Constraints**: which choices are invalid (prune early)?
3. **Goal**: when is the partial solution complete?
Then the loop is always **choose → explore → un-choose**.

</details>

**Q3.** Why does `res.push(path)` produce garbage, and what's the fix?

<details>
<summary>Answer</summary>

`path` is one shared mutable array. Every pushed reference points to the same array, which ends up empty. Push a **copy**: `res.push([...path])`.

</details>

**Q4.** In Generate Parentheses, why is `if (close < open)` better than generating all 2²ⁿ strings and filtering?

<details>
<summary>Answer</summary>

It *never builds* an invalid prefix. A string where closers exceed openers can't be repaired, so you prune the branch immediately. Pruning is what separates backtracking from brute force.

</details>

### Diagnose
- "Return **all** …" (subsets, permutations, combinations, partitions, valid configurations) · "N-Queens", "Sudoku", "Word Search" · small n (≤ ~20) in constraints.
- If the question asks for a **count/best** and subproblems overlap → DP instead.

### Template

```text
function backtrack(state):
    if goal(state): record a COPY; return
    for choice in choices(state):
        if not valid(choice): continue      // prune
        apply(choice)                        // choose
        backtrack(state)                     // explore
        undo(choice)                         // un-choose
```

```ts
function subsets(nums: number[]): number[][] {
  const res: number[][] = [], path: number[] = [];
  const dfs = (start: number): void => {
    res.push([...path]);                       // every node of the tree is a subset
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1);                              // i+1: each element used at most once
      path.pop();
    }
  };
  dfs(0);
  return res;
}

function permute(nums: number[]): number[][] {
  const res: number[][] = [], path: number[] = [];
  const used = new Array<boolean>(nums.length).fill(false);
  const dfs = (): void => {
    if (path.length === nums.length) { res.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true; path.push(nums[i]);
      dfs();
      path.pop(); used[i] = false;
    }
  };
  dfs();
  return res;
}

function combinationSum(candidates: number[], target: number): number[][] {
  const res: number[][] = [], path: number[] = [];
  const dfs = (start: number, remain: number): void => {
    if (remain === 0) { res.push([...path]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remain) continue;    // prune
      path.push(candidates[i]);
      dfs(i, remain - candidates[i]);          // i (not i+1): reuse allowed
      path.pop();
    }
  };
  dfs(0, target);
  return res;
}

function generateParenthesis(n: number): string[] {
  const res: string[] = [];
  const dfs = (cur: string, open: number, close: number): void => {
    if (cur.length === 2 * n) { res.push(cur); return; }
    if (open < n) dfs(cur + '(', open + 1, close);
    if (close < open) dfs(cur + ')', open, close + 1); // prune invalid prefixes
  };
  dfs('', 0, 0);
  return res;
}
```

**Handling duplicates in input:** sort first, then skip `if (i > start && nums[i] === nums[i-1]) continue;`: don't pick the same value twice *at the same decision level*.

**Complexity:** subsets O(n·2ⁿ) · permutations O(n·n!) · combinations ≈ C(n,k)·k.

### Pitfalls
- Pushing `path` instead of a copy.
- Forgetting to un-choose (state leaks between branches).
- `i` vs `i+1` in the recursive call (reuse vs. no reuse).
- Duplicate handling without sorting.

### Practice
Subsets · Combination Sum · Permutations · Subsets II · Generate Parentheses · Palindrome Partitioning · Word Search · N-Queens · Sudoku Solver

---

## Pattern 15 — Dynamic Programming

**Analogy:** Writing intermediate results on a whiteboard so you never solve the same sub-puzzle twice. DP isn't a mysterious technique; it's **recursion + remembering**.

### The 5-step method (works every time)

1. **Recurse first.** Can the answer be expressed using answers to *smaller versions of the same question*? Write that as plain recursion.
2. **Spot overlap.** Draw the call tree. Do the same arguments appear repeatedly? If yes → memoize.
3. **Define the state.** What's the *minimum information* that uniquely identifies a subproblem? (That's your DP index/indices.)
4. **Write the transition.** How does `dp[state]` come from smaller states?
5. **Order & base cases.** Fill in smaller → larger (bottom-up), then ask which previous states you actually still need → compress space.

### Think it through: House Robber → watch DP being *discovered*

**Q1.** Houses with values `nums[i]`; can't rob two adjacent. Standing at house `i`, what are your two choices, and what do they cost/earn?

<details>
<summary>Answer</summary>

Skip it → best of houses `0..i-1`. Rob it → `nums[i]` + best of houses `0..i-2` (can't use `i-1`). So `f(i) = max(f(i-1), f(i-2) + nums[i])`. Notice: the *question about the prefix* is the same question as the original. That's optimal substructure.

</details>

```ts
// Step 1: plain recursion, O(2^n). Correct but repeats work.
function robRecursive(nums: number[], i = nums.length - 1): number {
  if (i < 0) return 0;
  return Math.max(robRecursive(nums, i - 1), robRecursive(nums, i - 2) + nums[i]);
}

// Step 2: memoize (top-down), O(n)
function robMemo(nums: number[]): number {
  const memo = new Map<number, number>();
  const f = (i: number): number => {
    if (i < 0) return 0;
    const cached = memo.get(i);
    if (cached !== undefined) return cached;
    const v = Math.max(f(i - 1), f(i - 2) + nums[i]);
    memo.set(i, v);
    return v;
  };
  return f(nums.length - 1);
}

// Steps 3–5: bottom-up, then keep only the 2 values we still need → O(1) space
function rob(nums: number[]): number {
  let prev2 = 0, prev1 = 0; // best through i-2, best through i-1
  for (const x of nums) {
    [prev2, prev1] = [prev1, Math.max(prev1, prev2 + x)];
  }
  return prev1;
}
```

**Q2.** Coin Change (fewest coins to make `amount`). A greedy "largest coin first" fails on coins `[1,3,4]`, amount `6`. Why, and what does DP do instead?

<details>
<summary>Answer</summary>

Greedy: 4+1+1 = **3** coins. Optimal: 3+3 = **2**. A locally best choice (biggest coin) can be *regretted* later. DP tries **every** last coin: `dp[a] = 1 + min(dp[a − c])` over coins `c`. **Diagnostic:** if you can build a counterexample to the greedy rule, you need DP.

</details>

**Q3.** 0/1 Knapsack / Subset Sum in a 1D array: why does the inner loop run **backward**, but Coin Change (unbounded) runs **forward**?

<details>
<summary>Answer</summary>

`dp[s]` depends on `dp[s − x]`. Looping **backward** means `dp[s − x]` still holds the value from *before* this item was considered → each item used at most once (0/1). Looping **forward** lets `dp[s − x]` already include this item → reuse allowed (unbounded). The loop direction *is* the "can I reuse?" switch.

</details>

### Diagnose
- "Number of ways to…", "minimum/maximum cost/value/length…", "is it possible to…", "longest subsequence", "edit distance"; you make a choice at every step and the consequences overlap.
- Brute force is exponential recursion with repeated sub-calls.

### The families (name the family, and the state/transition falls out)

| Family | State | Transition sketch | Examples |
|--------|-------|-------------------|----------|
| **1D linear** | `dp[i]` = best using first i items | from `dp[i-1]`, `dp[i-2]`… | Climbing Stairs, House Robber, Decode Ways, Longest Increasing Subsequence |
| **Unbounded knapsack** | `dp[amount]` | try each item, loop **forward** | Coin Change, Coin Change II, Perfect Squares |
| **0/1 knapsack / subset** | `dp[sum]` | each item once, loop **backward** | Partition Equal Subset Sum, Target Sum |
| **Grid** | `dp[r][c]` | from top/left | Unique Paths, Minimum Path Sum |
| **Two sequences** | `dp[i][j]` over prefixes of A and B | match → diagonal+1; else max/min of neighbors | LCS, Edit Distance, Distinct Subsequences |
| **Interval / partition** | `dp[l][r]` | try every split point | Burst Balloons, Palindrome Partitioning II |
| **State machine** | `dp[i][state]` | transitions between states | Stock with Cooldown, Stock with k transactions |

```ts
function coinChange(coins: number[], amount: number): number {
  const dp = new Array<number>(amount + 1).fill(Infinity);
  dp[0] = 0;                                    // zero coins to make 0
  for (let a = 1; a <= amount; a++)
    for (const c of coins)
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}

function longestCommonSubsequence(a: string, b: string): number {
  const m = a.length, n = b.length;
  // dp[i][j] = LCS of a[0..i) and b[0..j)
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1] + 1                  // characters match: extend the diagonal
        : Math.max(dp[i - 1][j], dp[i][j - 1]); // else drop one char from either side
    }
  }
  return dp[m][n];
}

function canPartition(nums: number[]): boolean {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp = new Array<boolean>(target + 1).fill(false);
  dp[0] = true;
  for (const x of nums)
    for (let s = target; s >= x; s--)           // BACKWARD: each item at most once
      dp[s] = dp[s] || dp[s - x];
  return dp[target];
}
```

### Pitfalls
- **State missing information** (e.g., forgot "did I just rob the previous house?"). If the transition needs it, it belongs in the state.
- Wrong iteration order (a state read before it's computed).
- Base cases: write them first; unreachable states = `Infinity`/`-Infinity`, not 0.
- Memoizing functions that depend on mutable outside state.
- Jumping to the table before you have the recursion. **Always get the recurrence right first.**

### Practice (in this order)
Climbing Stairs · House Robber · Min Cost Climbing Stairs · Coin Change · Longest Increasing Subsequence · Unique Paths · Decode Ways · Word Break · Partition Equal Subset Sum · Longest Common Subsequence · Edit Distance · Best Time to Buy and Sell Stock with Cooldown · Burst Balloons

---

## Pattern 16 — Greedy

**Analogy:** Climbing a hill by always stepping uphill: it works only on a hill with a *single* peak. Greedy is correct only when you can **prove** the landscape is that kind.

**Core idea:** Make the locally best choice at each step and never reconsider. The skill isn't coding it (usually trivial); it's *justifying* it.

### Think it through

**Q1.** Maximum number of non-overlapping intervals. Candidate rules: pick the shortest first? earliest start first? earliest **end** first? Try to break each one.

<details>
<summary>Answer</summary>

- *Shortest first*: `[1,5], [4,6], [5,9]`… a short middle interval can block two good ones.
- *Earliest start*: one huge early interval blocks everything.
- **Earliest end** works: it leaves the maximum room for the rest. **Exchange argument:** in any optimal solution, swap its first interval for the earliest-ending one; it can't conflict with more, so the result is still optimal.

</details>

**Q2.** How do you decide between greedy and DP?

<details>
<summary>Answer</summary>

Hunt for a counterexample to your greedy rule on tiny inputs (3–4 elements, adversarial). If you can break it, or can't argue *why* a local choice is never regretted, use DP. Greedy typically involves **sorting** + a single pass, or a running "best so far / farthest reach."

</details>

### Diagnose
- Intervals/scheduling · "minimum number of X to cover/remove" · reachability (Jump Game) · "can be rearranged so that…" · Huffman, gas stations, task assignment.

```ts
function canJump(nums: number[]): boolean {
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;            // stranded before reaching i
    farthest = Math.max(farthest, i + nums[i]);
  }
  return true;
}

function eraseOverlapIntervals(intervals: number[][]): number {
  intervals.sort((a, b) => a[1] - b[1]);       // earliest END first
  let end = -Infinity, kept = 0;
  for (const [s, e] of intervals) {
    if (s >= end) { kept++; end = e; }
  }
  return intervals.length - kept;              // removals needed
}
```

### Pitfalls
- Trusting a greedy rule because it passes the examples. Examples are chosen to look friendly.
- Sorting by the wrong key (start vs end).

### Practice
Best Time to Buy and Sell Stock · Jump Game I/II · Gas Station · Non-overlapping Intervals · Partition Labels · Merge Triplets · Task Scheduler · Hand of Straights

---

## Pattern 17 — Bit Manipulation

**Analogy:** A panel of light switches. A row of n switches is a *subset* of n items, and flipping switches is cheap arithmetic.

### Think it through

**Q1.** Every number appears twice except one. Find it in O(n) time and **O(1)** space. What operation cancels a value against itself?

<details>
<summary>Answer</summary>

XOR: `x ^ x = 0` and `x ^ 0 = x`, and it's commutative/associative. XOR everything; pairs cancel and the loner remains.

</details>

**Q2.** What does `n & (n - 1)` do to the binary representation of `n`?

<details>
<summary>Answer</summary>

It **clears the lowest set bit** (subtracting 1 flips the lowest 1 and all zeros below it). Uses: count set bits (loop until 0), test power of two (`n > 0 && (n & (n-1)) === 0`).

</details>

### Essential tricks

| Trick | Meaning |
|-------|---------|
| `x ^ x = 0`, `x ^ 0 = x` | Cancel duplicates |
| `x & (x - 1)` | Clear lowest set bit |
| `x & -x` | Isolate lowest set bit |
| `1 << i` | Bit i as a mask |
| `(x >> i) & 1` | Read bit i |
| `x \| (1 << i)` / `x & ~(1 << i)` / `x ^ (1 << i)` | Set / clear / toggle bit i |
| Loop `mask` from `0` to `(1 << n) - 1` | Enumerate all subsets of n ≤ ~20 items |

```ts
const singleNumber = (nums: number[]): number => nums.reduce((a, b) => a ^ b, 0);

function hammingWeight(n: number): number {
  let count = 0;
  while (n !== 0) { n &= n - 1; count++; }
  return count;
}

const isPowerOfTwo = (n: number): boolean => n > 0 && (n & (n - 1)) === 0;
```

**JS/TS caveat:** bitwise operators work on **32-bit signed integers**. Use `>>> 0` to view as unsigned; above 2³¹ use `BigInt`.

### Practice
Single Number · Number of 1 Bits · Counting Bits · Missing Number · Power of Two · Reverse Bits · Sum of Two Integers · Subsets *(bitmask version)*

---

## Pattern 18 — Divide & Conquer / Quickselect

**Analogy:** Split a huge pile of exams among helpers, each grades their pile, then you combine the results. It pays off when *combining* is cheap.

**Core idea:** Split → solve halves recursively → combine. The cost follows the recurrence `T(n) = a·T(n/b) + f(n)`.

### Think it through

**Q1.** Merge sort: if two halves are already sorted, what does combining cost? What's the total?

<details>
<summary>Answer</summary>

Merging two sorted lists is O(n). Recurrence: `T(n) = 2T(n/2) + O(n)` → O(n log n) (log n levels × n work per level). Binary search: `T(n) = T(n/2) + O(1)` → O(log n). Quickselect: average `T(n) = T(n/2) + O(n)` → O(n).

</details>

**Q2.** To find the k-th smallest element, why don't you need to sort everything?

<details>
<summary>Answer</summary>

Partition around a pivot; the pivot lands in its final sorted position `p`. If `p === k` done; otherwise recurse into just **one** side. Work shrinks geometrically: n + n/2 + n/4 + … = O(n) on average (random pivot makes the O(n²) worst case very unlikely).

</details>

```ts
// k-th smallest, 0-indexed. Average O(n), worst O(n^2) (mitigated by the random pivot).
function quickselect(nums: number[], k: number): number {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const p = lo + Math.floor(Math.random() * (hi - lo + 1));
    [nums[p], nums[hi]] = [nums[hi], nums[p]];
    const pivot = nums[hi];
    let i = lo;
    for (let j = lo; j < hi; j++) {
      if (nums[j] < pivot) { [nums[i], nums[j]] = [nums[j], nums[i]]; i++; }
    }
    [nums[i], nums[hi]] = [nums[hi], nums[i]];   // pivot to its final position
    if (i === k) return nums[i];
    if (i < k) lo = i + 1; else hi = i - 1;
  }
  throw new RangeError('k out of range');
}
```

> Many duplicates degrade Lomuto partitioning; production code uses a 3-way partition.

### Practice
Merge Sort / Sort an Array · Kth Largest Element *(quickselect)* · Count of Smaller Numbers After Self *(merge-sort counting)* · Maximum Subarray *(D&C view)* · Median of Two Sorted Arrays

---

## Pattern 19 — Design Problems (Combining Structures)

**Core idea:** When a problem demands *several* operations in O(1)/O(log n), no single structure suffices. **Pair structures so each covers the other's weakness.**

**Socratic framing:** *List the operations required. For each, which structure makes it cheap? Can one structure's weakness be covered by another?*

**Example: LRU Cache** needs `get` and `put` in O(1), plus eviction of the *least recently used*.
- Hash map → O(1) lookup, but no recency order.
- Doubly linked list → O(1) reorder/evict given a node pointer, but O(n) lookup.
- **Together:** map `key → node`, list ordered by recency. Each covers the other's gap.

In JS, a `Map` remembers insertion order, so "delete and re-insert" gives you a compact solution:

```ts
class LRUCache {
  private m = new Map<number, number>();
  constructor(private capacity: number) {}

  get(key: number): number {
    const v = this.m.get(key);
    if (v === undefined) return -1;
    this.m.delete(key);   // refresh recency: move to the end
    this.m.set(key, v);
    return v;
  }

  put(key: number, value: number): void {
    if (this.m.has(key)) this.m.delete(key);
    else if (this.m.size === this.capacity) {
      this.m.delete(this.m.keys().next().value!); // first key = least recently used
    }
    this.m.set(key, value);
  }
}
```

> **Interview reality check:** interviewers often want to see the explicit **hash map + doubly linked list** version, since the `Map`-order trick can look like it dodges the point. Be able to write both, and explain *why* it works.

**Other combos:** Insert/Delete/GetRandom O(1) → array + hash map of indices · Min Stack → stack of `(value, minSoFar)` · Time-based key-value store → hash map + binary search · LFU Cache → map + frequency buckets · Twitter feed → map + heap merge.

### Practice
Min Stack · Implement Queue using Stacks · LRU Cache · Insert Delete GetRandom O(1) · Time Based Key-Value Store · Design Twitter · LFU Cache · Design Hit Counter

---

# Part 3 — Putting It Together

## 3.1 Master decision flow

```text
START: Read the problem.
│
├─ Asks for ALL solutions / configurations?  ─────────────────→ BACKTRACKING
│
├─ Count ways / min / max / feasible, with choices that overlap? ─→ DP  (try a greedy counterexample first)
│
├─ Input is a graph / grid / dependency / "states"?
│     ├─ shortest steps, unweighted ───────────────────────────→ BFS
│     ├─ shortest, weighted (≥0) ──────────────────────────────→ DIJKSTRA
│     ├─ ordering / prerequisites ─────────────────────────────→ TOPOLOGICAL SORT
│     ├─ group / connectivity merging ─────────────────────────→ UNION-FIND
│     └─ explore / count components ───────────────────────────→ DFS
│
├─ Tree?  ─────────────────────────────────────────────────────→ DFS (base case + combine) / BFS (levels)
│
├─ Linked list?  ──────────────────────────────────────────────→ dummy node, fast/slow, reversal
│
├─ Array / string:
│     ├─ sorted (or sorting is allowed)?
│     │      ├─ find target / boundary / "min X feasible" ──────→ BINARY SEARCH
│     │      ├─ pair / triplet ─────────────────────────────────→ TWO POINTERS
│     │      └─ intervals ──────────────────────────────────────→ SORT + SWEEP
│     ├─ contiguous subarray/substring?
│     │      ├─ non-negative / monotonic condition ─────────────→ SLIDING WINDOW
│     │      └─ negatives, "sum equals k" ──────────────────────→ PREFIX SUM + HASH MAP
│     ├─ "seen before / complement / frequency" ────────────────→ HASH MAP / SET
│     ├─ next greater / smaller / nested / matching ────────────→ (MONOTONIC) STACK
│     ├─ top-k / k-th / running median / merge k ───────────────→ HEAP
│     └─ prefix / dictionary of words ──────────────────────────→ TRIE
│
└─ Parity, "appears once", subsets of ≤ 20 ─────────────────────→ BIT MANIPULATION
```

## 3.2 When you're stuck: the unsticking protocol

1. **Shrink it.** Solve with n = 1, 2, 3 by hand. Write the answers. The pattern often shows itself.
2. **Say the brute force out loud** and find the wasted work. (The bottleneck is your clue.)
3. **Wish for a structure.** "If only I could instantly know ___." Then ask which structure gives that.
4. **Change the input.** What if sorted? Reversed? All the same? Only two distinct values?
5. **Relax a constraint.** Solve the easier version (no negatives, no duplicates), then add the constraint back.
6. **Reduce to a known problem.** "This is Two Sum, but the values are prefix sums." "This is BFS, but the nodes are board states."
7. **Work backwards.** What must be true one step before the final answer? (DP transitions, binary search on the answer.)
8. **Check the constraints again.** They hint at the intended complexity.

## 3.3 Interview communication script

```text
1. "Let me restate the problem…"          → confirm understanding
2. "A few clarifying questions…"          → duplicates? negatives? empty? sorted? size?
3. "Here's a small example…"              → walk one by hand
4. "The brute force is … O(…)"            → shows you have a baseline
5. "The bottleneck is … so I can use …"   → name the pattern & why it fits
6. "Here's my invariant…"                 → one sentence
7. [code, narrating key decisions]
8. "Let me trace through the example…"    → then edge cases
9. "Time O(…), space O(…); could be improved by … at the cost of …"
```

**Edge-case checklist:** empty input · single element · all duplicates · already sorted / reverse sorted · negatives / zeros · very large values (overflow) · cycles · disconnected graph · target at the boundary · k > n · `null` nodes.

## 3.4 Common mistakes (and their fixes)

| Mistake | Fix |
|---------|-----|
| Jumping to code before a plan | Spend the first 5 minutes on clarify → brute force → bottleneck |
| Memorizing solutions | Memorize the *question that unlocks* each pattern |
| Using a pattern because it's familiar | Verify its precondition (sorted? monotonic? non-negative?) |
| Off-by-one in loops and bounds | State the invariant and what each pointer *means* |
| Mutating shared state in recursion | Copy on record; undo on return |
| Ignoring complexity of "simple" ops | `shift`, `splice`, `slice`, string concat in loops can be O(n) |
| Not testing | Always trace a small example + one edge case |
| Not saying the trade-off | Always end with time/space and one alternative |

---

# Part 4 — Practice System

## 4.1 Name-that-pattern self-test

Cover the answers. For each, name the pattern **and the one signal** that gave it away.

1. Sorted array, find two numbers that sum to a target using O(1) space.
2. Longest substring with at most 2 distinct characters.
3. Count subarrays summing to `k`, where numbers can be negative.
4. Smallest ship capacity to deliver all packages within D days.
5. For each day, how many days until a warmer temperature?
6. The k most frequent words in a document.
7. Can all courses be completed given prerequisite pairs?
8. Fewest coins to make an amount.
9. All valid combinations of n pairs of parentheses.
10. Minimum number of meeting rooms for a list of meetings.
11. Shortest sequence of single-letter edits turning word A into word B.
12. Detect a cycle in a linked list using O(1) memory.
13. After a stream of "connect(a, b)" operations, are x and y connected?
14. Running median of a number stream.
15. Maximum profit from a single buy and a single sell.

<details>
<summary>Answers</summary>

1. **Two pointers**: sorted + pair + O(1) space.
2. **Sliding window** with a count map: contiguous + "at most k distinct" (monotonic).
3. **Prefix sum + hash map**: negatives rule out sliding window.
4. **Binary search on the answer**: "minimum X such that feasible," and feasibility is monotonic.
5. **Monotonic stack**: "next greater element."
6. **Heap (size k) or bucket sort** with a hash map for counts: "top k."
7. **Topological sort / cycle detection** in a directed graph: dependencies.
8. **DP (unbounded knapsack)**: min count; greedy fails on `[1,3,4]`.
9. **Backtracking** with pruning (`close < open`): "generate all."
10. **Sort + sweep**, or a min-heap of end times: interval overlap / max concurrency.
11. **BFS on an implicit graph**: "fewest steps" over states (words).
12. **Fast & slow pointers**: cycle + O(1) memory.
13. **Union-Find**: dynamic connectivity.
14. **Two heaps**: max-heap lower half, min-heap upper half.
15. **Greedy (track the running minimum)**, or DP with state; one pass.

</details>

## 4.2 Six-week plan (≈ 1.5 hrs/day; adjust to your timeline)

Work *backwards from your interview date*. If you have fewer than 6 weeks, compress by dropping the hardest problems per pattern, not whole patterns.

| Week | Patterns | Output |
|------|----------|--------|
| 1 | Hash map · Two pointers · Sliding window · Prefix sum | 12–15 problems; rebuild templates from memory |
| 2 | Fast/slow · Linked lists · Stack/monotonic · Binary search | 12–15 problems; do binary-search-on-answer ×4 |
| 3 | Sorting/intervals · Heap · Trees (DFS/BFS/BST) · Trie | 15 problems; write the `Heap` class from memory |
| 4 | Graphs: BFS/DFS · Topo sort · Union-Find · Dijkstra | 12–15 problems; model 3 problems as graphs *before* coding |
| 5 | Backtracking · DP (1D → grid → two strings → knapsack) | 15 problems; always write recursion → memo → table |
| 6 | Greedy · Bits · Design · **Mixed mock interviews** | Timed 45-min mocks, mixed patterns, narrated aloud |

**Daily rhythm:** 1 new problem (struggle ≤ 20 min, then read hint) → 1 *review* problem from 3–7 days ago, re-solved cold → 5 min writing the pattern-log entry.

**Spaced repetition:** re-solve each problem at **+1 day, +1 week, +1 month**. If you can't re-solve it, you didn't learn the pattern; you learned the solution.

## 4.3 Pattern log template

Keep one entry per problem (a markdown file or spreadsheet is fine).

```markdown
### <Problem name> (<date>)
- **Signal(s) that should have tipped me off:**
- **Brute force & complexity:**
- **Bottleneck:**
- **Pattern & why it fits:**
- **Invariant (one sentence):**
- **Where I got stuck / bug I hit:**
- **Re-solve dates:** +1d ☐  +1w ☐  +1m ☐
```

After ~30 entries, scan the **"signals I missed"** lines. That list is your personal blind spot, and the highest-leverage thing to study.

## 4.4 Signs you've reached mastery

- You state the brute force and its bottleneck within a minute, *before* thinking about patterns.
- You can explain **why** a pattern is correct (the safe-discard argument, the invariant, the exchange argument), not just how it's coded.
- On a new problem you ask "what's monotonic? what's repeated? what are the nodes and edges?" automatically.
- You choose between two valid approaches (heap vs quickselect, BFS vs DFS, DP vs greedy) and justify the trade-off.
- You can *derive* a pattern you've forgotten from first principles.

---

# Appendix — Complexity Cheat Sheet & TS Gotchas

## A. Data structure operations (average unless noted)

| Structure | Access | Search | Insert | Delete | Notes |
|-----------|--------|--------|--------|--------|-------|
| Array | O(1) | O(n) | O(n) *(end: O(1) amortized)* | O(n) | `shift`/`unshift`/`splice` are O(n) |
| Hash map/set | – | O(1) | O(1) | O(1) | Worst case O(n) |
| Stack / Queue (index-based) | – | O(n) | O(1) | O(1) | Use head index, not `shift()` |
| Linked list | O(n) | O(n) | O(1) with pointer | O(1) with pointer | |
| Binary heap | peek O(1) | O(n) | O(log n) | O(log n) | Build from array: O(n) |
| Balanced BST | – | O(log n) | O(log n) | O(log n) | Not built into JS |
| Trie | – | O(L) | O(L) | O(L) | L = word length |
| Union-Find | – | ≈ O(α(n)) | – | – | Near-constant |

## B. Algorithm complexities

| Algorithm | Time | Space |
|-----------|------|-------|
| Binary search | O(log n) | O(1) |
| Merge sort | O(n log n) | O(n) |
| Quicksort | O(n log n) avg, O(n²) worst | O(log n) |
| Heap sort | O(n log n) | O(1) |
| Quickselect | O(n) avg | O(1) |
| BFS / DFS | O(V + E) | O(V) |
| Dijkstra (binary heap) | O((V + E) log V) | O(V) |
| Topological sort | O(V + E) | O(V) |
| Subsets / permutations | O(n·2ⁿ) / O(n·n!) | O(n) recursion |
| 2D DP (n × m) | O(nm) | O(nm), often reducible to O(m) |

**Recursion space counts:** a recursive DFS uses O(depth) stack space even if you allocate nothing else.

## C. TypeScript / JavaScript gotchas

- `arr.sort()` sorts **as strings**. Always pass `(a, b) => a - b`.
- `Array.prototype.shift()` is O(n); implement queues with an array + head index.
- Use `Map`/`Set` instead of plain objects for arbitrary keys; object keys are coerced to strings.
- Integer division: `Math.floor(a / b)` (or `a / b | 0` for 32-bit values); `(lo + hi) >> 1` is fine for typical sizes, but `lo + ((hi - lo) >> 1)` is the habit-safe form.
- Bitwise ops are 32-bit signed; `>>> 0` for unsigned; `BigInt` beyond 2³¹.
- `Number.MAX_SAFE_INTEGER` ≈ 9×10¹⁵; beyond that, use `BigInt`.
- `Math.max(...bigArray)` can exceed the argument limit (~10⁵); use `reduce`.
- `new Array(n).fill([])` shares **one** array across all slots. Use `Array.from({ length: n }, () => [])`.
- Strings are immutable: building with `+=` in a loop can be O(n²) in the worst case; collect pieces and `join('')`.
- Default recursion depth is roughly 10⁴ frames; deep recursion on 10⁵ nodes needs an explicit stack.
- `[...str]` iterates by Unicode code points; `str[i]` by UTF-16 units (matters only for emoji/astral characters).

---

*The point of all of this: patterns are compressed experience. When you can explain **why** each one works, which assumption it relies on and what it lets you safely discard, you stop memorizing solutions and start deriving them.*
