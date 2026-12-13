// # 234. Palindrome Linked List

var isPalindrome = function(head) {
         let slow = head;
    let fast = head;

    // find middle of the linked list
    while(fast !== null && fast.next !== null){

        slow = slow.next;
        fast = fast.next.next;
    }

    // Reversing the linked list making middle null
    let prev = null;
    let curr = slow;

    while(curr !== null){

        let temp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = temp;
    }

    // checking whether palindrome or not
    let firstHalf = head;
    let secondHalf = prev;

    while(firstHalf !==null && secondHalf !== null){

        if(firstHalf.val !== secondHalf.val){
            return false;
        }

        firstHalf = firstHalf.next;
        secondHalf = secondHalf.next;
    }
    
    return true;
};

