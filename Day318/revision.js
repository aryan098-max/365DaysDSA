// # 203. Remove Linked List Elements

var removeElements = function(head, val) {
        // creating a sentinel node
    let sentinel = new ListNode();
    sentinel.next = head;

    let prev = sentinel;

 // while moving pointer two steps ahead check for both prev and prev.next !== null
    while(prev !== null && prev.next !== null){

        if(prev.next.val === val){
            prev.next = prev.next.next;
        } else {
            prev = prev.next;
        }
    }

    return sentinel.next;
};