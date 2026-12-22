// # 26. Remove Duplicates from Sorted Array

var removeDuplicates = function(nums) {
        // A tracker to track the position of unique elements
    let tracker = 0;

    for(let i=0; i<nums.length; i++){

        if(nums[i]>nums[tracker]){

            tracker = tracker + 1;
            // shift unique ahead
            nums[tracker] = nums[i];
        }
    }
    console.log(nums);
    return (tracker+1);
};