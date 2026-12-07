// # 485. Max Consecutive Ones

var findMaxConsecutiveOnes = function(nums) {
        let currentCount = 0;
    let maxCount = 0;

    for(let i=0; i<nums.length; i++){

        if(nums[i] === 1){
            currentCount = currentCount + 1;
        } else {
            maxCount = Math.max(maxCount, currentCount);
            currentCount = 0;
        }
    }

    return Math.max(maxCount, currentCount);
};