/**
    Insertion Sort
    --------------
    
    The insertion sort works by comparing the value at the current index to values at previous/lower indices.
    The idea is that, at every index, we check to see if the value at the current index is greater than or equal to the value at the previous index:
    if so, no changes are needed. If the value at the current index is less than the value at the previous index, (or rather, if the previous index has a value greater than the current index)
    then loop through the previous indices to find at what index the value is less than or equal to the current index value;
    the value at the current index and prior indexes are swapping until the stopping point (current index is greater or equal) has been reached.

    For example, consider this list: [2,3,6,5,4,8]

    We begin the algorithm by looping through the given list argument; we will call that index `currentIndex`. 
    We start off at index 1 because a list/array with a single item is sorted by default (there is no other elements to compare to).

    The first index in which a swap is needed is index 3, which has the value 5.
    At every index, we check the value at the previous index - in this case, the value at the previous index is 6.
    5 is less than 6, and so a swap is needed. Begin swapping current and lower indexes until current index is greater than or equal to;
    this is typically achieved with a while loop.

    After swapping for the first time (swapping 5 and 6), we see that 5 is now in 6's old position and from that point, 5 is greater than 3, so the swapping can stop now.

    So the list now becomes [2,3,5,6,4,8]

    An important note: the `currentIndex` now points to the value 6 since 5 and 6 swapped places.

    We move to the next iteration (currentIndex + 1), now at index 4

    We see the value 4; 4 is less than 6 - we must now begin swapping:

    - 4 swaps with 6, the list is now [2,3,5,4,6,8], check again: 4 is less than 5
    - 4 swaps with 5, the list is now [2,3,4,5,6,8], check again: 4 is greater than 3
    - we stop

    currentIndex now has the value 6

    We move again to the next iteration (currentIndex + 1), now at index 5

    We see the value 8, 8 is greater than 6, and so we stop.

    The final list is [2,3,4,5,6,8]

    Return the given list.

    
    Assumptions:
    - given list is at least 2 items in length
    - given list consists only of numbers

    Complexity:
    - Best Case Scenario: O(n)
    - Worst Case Scenario: O(n^2)
*/
function insertionSort(list: number[]) {
    // If the given argument is empty
    if (!list || !Array.isArray(list) || list.length <= 1) {
        console.log('Nothing to do; returning argument');
        return list;
    }

    // loop through each index of the list, starting at index 1
    for (let currentIndex = 1; currentIndex < list.length; currentIndex++) {
        /*
            create variables for the previous index and the swap index; this is important because this is our reference point THAT CHANGES
            in each swap. So instead of viewing as "is current index less that previous", we view as "is the prior index greater than the next index".
            For each swap, we just decrement the prior index and the swap index. Swap index is just the index we want to compare and potentially swap with,
            which is basically the index after the previous - both changes, like a sliding window.
        */
        let previousIndex = currentIndex - 1;
        let swapIndex = currentIndex;
        
        // swap current and lower indices, as long as the value at the previous index is greater than the value at the next index
        while (previousIndex >= 0 && list[previousIndex] > list[swapIndex]) {
            // we need a temporary variable for the value at the current index
            const previousIndexValue = list[previousIndex];
            const swapIndexValue = list[swapIndex];

            console.log(`doing swap:`, {
                previousIndex,
                swapIndex,
                previousIndexValue,
                swapIndexValue,
            });

            // swap values at indices
            list[previousIndex] = swapIndexValue;
            list[swapIndex] = previousIndexValue;

            // decrease previousIndex
            console.log(`swap results:`, {
                list,
                swapIndexValue: list[swapIndex],
                previousIndexValue: list[previousIndex]
            });

            // this part is important in making the while loop work:
            // basically, for each while-loop iteration, check if the previous index's value is greater than the index's value after it
            previousIndex -= 1;
            swapIndex -= 1;
        }
    }

    // return the list
    return list;
}

console.log(insertionSort([2,3,6,5,4,8]));

/*
function insertionSortShifted(list: number[]): number[] {
    if (!Array.isArray(list) || list.length <= 1) {
        return list;
    }

    for (let currentIndex = 1; currentIndex < list.length; currentIndex++) {
        const key = list[currentIndex];
        let previousIndex = currentIndex - 1;

        while (previousIndex >= 0 && list[previousIndex] > key) {
            list[previousIndex + 1] = list[previousIndex];
            previousIndex -= 1;
        }

        list[previousIndex + 1] = key;
    }

    return list;
}
*/