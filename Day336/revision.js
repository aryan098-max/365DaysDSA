// # 160. Intersection of Two Linked Lists

var getIntersectionNode = function(headA, headB) {

    let skipA = headA;
    let skipB = headB;
    let setNodes = new Set();

    while(skipA !== null){
        setNodes.add(skipA);
        skipA = skipA.next;
    }

    while(skipB !== null){

        if(setNodes.has(skipB)){
            return skipB;
        }
        skipB = skipB.next;
    }

    return null;
};