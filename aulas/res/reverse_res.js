function reverse(arr) {
    const reversed_list = []
    for (let i = 0; i < arr.length; i ++) {
        reversed_list[i] = arr[arr.length - 1 - i]
    }

    return reversed_list
}

console.log(reverse([12, 3, 4, 5, 1]))