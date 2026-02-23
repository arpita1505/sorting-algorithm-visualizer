import React, { useState, useEffect } from "react";

const SortingVisualizer = () => {
  const [selectedAlgo, setSelectedAlgo] = useState("");
  const [array, setArray] = useState([]);
  const [speed, setSpeed] = useState(100);
  const [activeIndices, setActiveIndices] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [sortedIndices, setSortedIndices] = useState([]);





  useEffect(() => {
    generateArray();
  }, []);

  const generateArray = () => {
  const newArray = [];
  for (let i = 0; i < 20; i++) {
    newArray.push(Math.floor(Math.random() * 100) + 10);
  }

  setArray(newArray);
  setSortedIndices([]);   // reset sorted bars
};

  const bubbleSort = async () => {
  setIsSorting(true);  
  let arr = [...array];

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {

      setActiveIndices([j, j + 1]); // highlight comparing bars

      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        setArray([...arr]);
      }

      await new Promise(resolve => setTimeout(resolve, speed));
    }
    setSortedIndices(prev => [...prev, arr.length - i - 1]);
  }

  setActiveIndices([]); // remove highlight after sorting
  setSortedIndices(arr.map((_, index) => index));
  setIsSorting(false);
};
const mergeSort = async () => {
  setIsSorting(true);

  let arr = [...array];
  await mergeSortHelper(arr, 0, arr.length - 1);

  setActiveIndices([]);
  setSortedIndices(arr.map((_, index) => index));
  setIsSorting(false);
};
const mergeSortHelper = async (arr, left, right) => {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  await mergeSortHelper(arr, left, mid);
  await mergeSortHelper(arr, mid + 1, right);
  await merge(arr, left, mid, right);
};

const merge = async (arr, left, mid, right) => {
  let leftPart = arr.slice(left, mid + 1);
  let rightPart = arr.slice(mid + 1, right + 1);

  let i = 0;
  let j = 0;
  let k = left;

  while (i < leftPart.length && j < rightPart.length) {
    setActiveIndices([k]);

    if (leftPart[i] <= rightPart[j]) {
      arr[k] = leftPart[i];
      i++;
    } else {
      arr[k] = rightPart[j];
      j++;
    }

    setArray([...arr]);
    await new Promise(resolve => setTimeout(resolve, speed));
    k++;
  }

  while (i < leftPart.length) {
    arr[k] = leftPart[i];
    i++;
    k++;
    setArray([...arr]);
    await new Promise(resolve => setTimeout(resolve, speed));
  }

  while (j < rightPart.length) {
    arr[k] = rightPart[j];
    j++;
    k++;
    setArray([...arr]);
    await new Promise(resolve => setTimeout(resolve, speed));
  }
};
const compareAlgorithms = async () => {
  setIsSorting(true);

  const arr1 = [...array];
  const arr2 = [...array];

  // Measure Bubble Sort
  let start = performance.now();
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr1.length - i - 1; j++) {
      if (arr1[j] > arr1[j + 1]) {
        [arr1[j], arr1[j + 1]] = [arr1[j + 1], arr1[j]];
      }
    }
  }
  let bubbleTime = performance.now() - start;

  // Measure Merge Sort
  start = performance.now();
  await mergeSortHelper(arr2, 0, arr2.length - 1);
  let mergeTime = performance.now() - start;

  alert(`Bubble Sort Time: ${bubbleTime.toFixed(2)} ms\nMerge Sort Time: ${mergeTime.toFixed(2)} ms`);

  setIsSorting(false);
};
const quickSort = async () => {
  setIsSorting(true);

  let arr = [...array];
  await quickSortHelper(arr, 0, arr.length - 1);

  setActiveIndices([]);
  setSortedIndices(arr.map((_, index) => index));
  setIsSorting(false);
};
const quickSortHelper = async (arr, low, high) => {
  if (low < high) {
    const pivotIndex = await partition(arr, low, high);
    await quickSortHelper(arr, low, pivotIndex - 1);
    await quickSortHelper(arr, pivotIndex + 1, high);
  }
};

const partition = async (arr, low, high) => {
  let pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    setActiveIndices([j, high]); // highlight pivot comparison

    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      setArray([...arr]);
      await new Promise(resolve => setTimeout(resolve, speed));
    }

    await new Promise(resolve => setTimeout(resolve, speed));
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  setArray([...arr]);
  await new Promise(resolve => setTimeout(resolve, speed));

  return i + 1;
};

  return (
    
    <div style={{
  textAlign: "center",
  fontFamily: "Arial",
  padding: "20px"
}}>

        <div style={{ margin: "20px" }}>
  <label>Speed: </label>
  <input
    type="range"
    min="10"
    max="500"
    value={speed}
    onChange={(e) => setSpeed(Number(e.target.value))}
  />
</div>

      <button 
  onClick={generateArray} 
  disabled={isSorting}
  style={{ margin: "10px" }}
>
  Generate New Array
</button>

<button
  onClick={() => {
    setSelectedAlgo("bubble");
    bubbleSort();
  }}
  disabled={isSorting}
  style={{ margin: "10px" }}
>
  Bubble Sort
</button>

<button
  onClick={() => {
    setSelectedAlgo("merge");
    mergeSort();
  }}
  disabled={isSorting}
  style={{ margin: "10px" }}
>
  Merge Sort
</button>

<button 
  onClick={() => {
    setSelectedAlgo("compare");
    compareAlgorithms();
  }}
  disabled={isSorting}
  style={{ margin: "10px" }}
>
  Compare Bubble vs Merge
</button>
<button
  onClick={() => {
    setSelectedAlgo("quick");
    quickSort();
  }}
  disabled={isSorting}
  style={{ margin: "10px" }}
>
  Quick Sort
</button>
{selectedAlgo && (
  <div style={{
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f4f4f4",
    borderRadius: "8px",
    maxWidth: "600px",
    marginLeft: "auto",
    marginRight: "auto"
  }}>
    {selectedAlgo === "bubble" && (
      <>
        <h3>Bubble Sort</h3>
        <p>Time Complexity: O(n²)</p>
        <p>Space Complexity: O(1)</p>
        <p>Repeatedly swaps adjacent elements if they are in wrong order.</p>
      </>
    )}

    {selectedAlgo === "merge" && (
      <>
        <h3>Merge Sort</h3>
        <p>Time Complexity: O(n log n)</p>
        <p>Space Complexity: O(n)</p>
        <p>Divide and conquer algorithm that splits and merges arrays.</p>
      </>
    )}

    {selectedAlgo === "quick" && (
      <>
        <h3>Quick Sort</h3>
        <p>Average Time: O(n log n)</p>
        <p>Worst Time: O(n²)</p>
        <p>Space Complexity: O(log n)</p>
        <p>Uses pivot partitioning to sort elements.</p>
      </>
    )}
  </div>
)}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          height: "300px",
        }}
      >
        {array.map((value, index) => (
          <div
            key={index}
            style={{
              height: `${value * 3}px`,
              width: "25px",
              borderRadius: "4px",
              transition: "height 0.2s ease, background-color 0.2s ease",

              backgroundColor: sortedIndices.includes(index)
                ? "green"
                : activeIndices.includes(index)
                ? "red"
                : "blue",
              margin: "0 2px",
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default SortingVisualizer;
