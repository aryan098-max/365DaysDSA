// # 283. Move Zeroes

var moveZeroes = function(nums) {
    
    let x = 0;

    for(let i=0; i<nums.length; i++){

        if(nums[i] !== 0){

            nums[x] = nums[i];
            x++;
        }
    }

    // Fill the rest of the position with zero

    for(let j=x; j<nums.length; j++){

        nums[j] = 0;
    }

    return nums;
};