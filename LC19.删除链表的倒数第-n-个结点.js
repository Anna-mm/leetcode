// 输入：head = [1,2,3,4,5], n = 2
// 输出：[1,2,3,5]
// 如果我们能够得到的是倒数第 n 个节点的前驱节点而不是倒数第 n 个节点的话，删除操作会更加方便。
// 因此我们可以考虑在初始时将 slow 指向哑节点，fast 遍历到链表的末尾时，slow 的下一个节点就是我们需要删除的节点。
// 这道题用快慢指针的解法很有意思，可以想象成玩骰子游戏。


// 方案一：快慢指针
/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 *
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
 var removeNthFromEnd = function(head, n) {
    const dummy = new ListNode(0);
    dummy.next = head;

    let fast = head;
    let slow = dummy;

    // 快指针先走 n 步
    for (let i = 0; i < n; i++) {
        fast = fast.next;
    }
    while (fast !== null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
};