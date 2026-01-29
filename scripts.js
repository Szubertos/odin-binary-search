console.log("hello");

class Node {
    constructor (root) {
        this.root = root;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor (root) {
        this.root = root;
    }

    insert = function(value, treeNode = this.root) {
        if (value > treeNode.root) {
            if(treeNode.right == null) {
                let node = new Node(value);
                treeNode.right = node;
                return true;
            } else {
                return this.insert(value, treeNode.right);
            }
        } else {
            if(treeNode.left == null) {
                let node = new Node(value);
                treeNode.left = node;
                return true;
            } else {
                return this.insert(value, treeNode.left);
            }
        }
    }

    deleteItem = function (value, treeNode = this.root) {
        if (treeNode.root == value) {
            //delete node
        } else if (treeNode.root < value) {
            return deleteItem(value, )
        } else {

        }
    }
}

const buildTree = function(arr, start = 0, end = arr.length-1) {
    if (start > end) return null;
    let mid = start + Math.floor((end - start) / 2);
    const rootNode = new Node(arr[mid]);
    rootNode.left = buildTree(arr, start, mid -1);
    rootNode.right = buildTree(arr, mid+1, end);
    return rootNode;
}



const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right != null && node.right != undefined) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.root}`);
  if (node.left != null && node.left != undefined) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

let newArr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
newArr.sort(function(a, b){return a - b});
const tree = new Tree(buildTree(newArr));
console.log(prettyPrint(tree.root));
tree.insert(17);
tree.insert(2);
console.log(prettyPrint(tree.root));