// # 231. Power of Two

var isPowerOfTwo = function(n) {
    
    // base case, it means that it is even number
    // if n === 1, it means quotient is 1 
    if(n === 1) return true;

    // n = 3, becomes 0.5..., therefore, n < 1
    if( n<1 || (n%2 !== 0)) return false;

    return isPowerOfTwo(n/2);

};