/*
    QuickSort
*/
function quickSort(array: number[], startIndex: number, endIndex: number) {
    const isBaseCase = (endIndex - startIndex + 1) <= 1;
    console.log({ array, startIndex, endIndex, isBaseCase });
    if (isBaseCase) {
        return array;
    }

    let pivotValue = array[endIndex];
    let targetSwapIndex = startIndex; // this points to index where the value is greater than the pivot; this is supposed to be a value greater than or equal to the pivot

    // iterate through list
    for (let currentArrayIndex = startIndex; currentArrayIndex < endIndex; currentArrayIndex++) {
        const currentIndexValue = array[currentArrayIndex];

        // if the current index value is less than the pivot,
        // swap indexes/values of the current index/value with the target swap index/value.
        // basically, what we're doing is moving up the target swap index up to where all values at
        // lesser indexes are less than the value at the target swap index.
        // when the loop is over, we swap the current pivot index/value with target swap index/value
        // because the condition was to swap when the pivot is greater than the current index/value,
        // meaning doing the swap after the loop maintains the sort
        if (currentIndexValue < pivotValue) {
            const tmp = array[targetSwapIndex];
            array[targetSwapIndex] = currentIndexValue;
            array[currentArrayIndex] = tmp;
            targetSwapIndex++;
        }
    }

    // now, swap the current pivot index/value with the target swap index/value
    array[endIndex] = array[targetSwapIndex];
    array[targetSwapIndex] = pivotValue;

    // do the same thing to left and right halves of the array
    quickSort(array, startIndex, targetSwapIndex - 1);
    quickSort(array, targetSwapIndex + 1, endIndex);

    return array;
}

const sampleQuickSort = [2,6,4,3,1,9,8,10,7];

console.log(quickSort(sampleQuickSort, 0, sampleQuickSort.length - 1));