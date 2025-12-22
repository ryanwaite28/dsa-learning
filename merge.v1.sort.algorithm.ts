/*
    Merge function

    Merge two lists into 1 list.
    Intended to be used as part of a merge sort function.
    Function assumes both left and right lists are sorted ASC.

    Main Idea:
    - setup array that will consolidate the 2 input arrays
    - setup 2 pointers, one for the left and right input arrays
    - setup a while loop that continues to run until the main return array has the same length as the 2 given arrays
    - in each loop iteration:
        - get the values at the current pointer for both left/right array
            - if the left pointer value is greater than the right pointer value, push the left value into main array and increment left pointer
            - if the left pointer value is less than the right pointer value, push the right value into main array and increment right pointer
            - if both values are the same, push the left value first then the right; increment both pointers
            - if the left pointer has no value but the right does, push right value and increment right pointer - for cases when end of list is reached first before the other
            - if the right pointer has no value but the left does, push right value and increment left pointer - for cases when end of list is reached first before the other
    - after loop, return array
*/
function merge(left: number[], right: number[]): number[] {
    console.log(`Merging:`, { left, right });
    const array: number[] = [];
    let leftListPointer: number = 0;
    let rightListPointer: number = 0;

    while (array.length !== (left.length + right.length)) {
        const leftValue: number = left[leftListPointer];
        const rightValue: number = right[rightListPointer];
        console.log('Comparing:', { leftListPointer, rightListPointer, leftValue, rightValue, array });

        if (leftValue === undefined && rightValue !== undefined) {
            console.log('left pointer end reached, right has value; adding');
            array.push(rightValue);
            rightListPointer += 1;
            continue;
        }
        else if (leftValue !== undefined && rightValue === undefined) {
            console.log('right pointer end reached, left has value; adding');
            array.push(leftValue);
            leftListPointer += 1;
            continue;
        }
        
        if (leftValue <= rightValue) {
            array.push(leftValue);
            leftListPointer += 1;
        }
        else if (rightValue < leftValue) {
            array.push(rightValue);
            rightListPointer += 1;
        }
        else {
            console.warn(`No action in merge`);
            throw new Error(`Unintended case reached for merge`);
        }
    }
    console.log('finished merge:', array);
    return array;
}

/* 
    MergeSort Function

    When given a list, recursively call this function with smaller versions of the list.
    Base Cases:
        - when given argument is empty, not an array, or an array of length <= 1, return array
        - when given argument is an array of length === 2, return a manual sorted array by comparing the 2 elements
    
    When given argument is an array of length > 2:
        - get the value of (array.length / 2), which will be the middle index; prefer using ceil instead of floor to have longer left list than right, which will help in preserving order/making function stable
        - split the array into 2 halves by using the middle index
        - recursively call mergeSort on the 2 lists, left and right, and store results into variables
        - merge the 2 sub arrays into 1
        - return merged array
*/
function mergeSort(array: number[]): number[] {
    // array = array.slice(startIndex, endIndex);
    console.log({ array });
    
    if (!array || !Array.isArray(array) || array.length <= 1) {
        return array;
    }
    if (array.length == 2) {
        return array[0] <= array[1]
            ? array
            : [array[1], array[0]]
    }

    const middleIndex: number = Math.ceil(array.length / 2);
    const left = mergeSort(array.slice(0, middleIndex));
    const right = mergeSort(array.slice(middleIndex));
    const merged = merge(left, right);
    return merged;

    // Or in a way with less reduce variables
    // return merge(mergeSort(array.slice(0, middleIndex)), /* left */ mergeSort(array.slice(middleIndex)) /* right */);
}

const sample: number[] = [2,6,4,3,1,9,8,10,7];
console.log(mergeSort(sample));