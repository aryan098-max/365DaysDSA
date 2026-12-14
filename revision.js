// # 7. Reverse Integer

var reverse = function(x) {

     const MAX_INT = 2147483647
     let xCopy = x;
        xCopy = Math.abs(xCopy);
        let reversedNum = 0;

        while(xCopy > 0){

            let lastDigit = xCopy % 10;

            // Check BEFORE multiplying by 10
            // Check whether multiplying by 10 and adding lastDigit will exceed 2147483647 (2³¹ - 1) before performing the math:

            if (reversedNum > Math.floor((MAX_INT - lastDigit) / 10)) {
            return 0;
            }
            
            reversedNum = (reversedNum * 10) + lastDigit;
            xCopy = Math.floor(xCopy/10);
        }

        // Corner case
        // upper limit is limit-1;
        let limit = Math.pow(2,31);

        if(reversedNum > limit-1 || reversedNum < -limit){
            return 0;
        }

        return (x<0) ? -reversedNum : reversedNum;
};