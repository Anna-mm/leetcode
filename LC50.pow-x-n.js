// 实现 pow(x, n) ，即计算 x 的 n 次幂函数

// 输入：x = 2.00000, n = 10
// 输出：1024.00000

// 输入：x = 2.10000, n = 3
// 输出：9.26100

// 输入：x = 2.00000, n = -2
// 输出：0.25000
// 解释：2-2 = 1/22 = 1/4 = 0.25

/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
 var myPow = function(x, n) {
    if (n === 0) {return 1}
    return n > 0 ? quickMul2(x, n) : 1.0 / quickMul2(x, -n);
};

// 方案一：暴力求解法，超时时间限制
function quickMul1(x, n) {
    let result = x;
    let step = x;

    while(--n) {
        result = result * step;
        console.log(result);
    }
    return result;
}

// 方案二：折半循环（我说的）
function quickMul2(x, n) {
    let result = 1.0;
    // 贡献的初始值为 x
    let step = x;
    while (n > 0) {
        // n 为奇数，需要额外乘以一个 step
        if (n % 2 == 1) {
            result *= step;
        }
        // step = step * step
        step *= step;
        // n 折半
        n = Math.floor(n / 2);
    }
    return result;
}
// 假定：x = 5， n =7, step = 5
// 第一轮：result = 1.0 * 5, step = 5 * 5, n = 3
// 第二轮：result = result * step = 5 * 5 * 5, step = 5 * 5 * 5 * 5, n = 1
// 第三轮：result = result * step = (5 * 5 * 5) * (5 * 5 * 5 * 5)
// 一共 7 个 5 相乘