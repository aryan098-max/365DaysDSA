// # 9. Palindrome Number

var isPalindrome = function(x) {
    
    // Negative number always -121 = 121- (- at the end)
    if(x<0){
        return false;
    }

    let replicatedNum = x;
    let reversedNum = 0

    while(replicatedNum>0){

        let lastDigit = replicatedNum%10;
        reversedNum = (reversedNum * 10) + lastDigit;
        replicatedNum = Math.floor(replicatedNum/10);
    }

    if(reversedNum === x){
        return true;
   }

   return false;
};