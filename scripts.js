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
    deleteParentConnection = function(value, treeNode = this.root){
        if (treeNode.left.root == value) {
            treeNode.left = null;
            return true;
        } else if (treeNode.right.root == value) {
            treeNode.right = null;
            return true;
        } else {
            if (treeNode.root < value) {
                this.deleteParentConnection(value, treeNode.right);
            } else {
                this.deleteParentConnection(value, treeNode.left);
            }

        }
    }

    connectToParent = function(childNode, deletedNodeValue, treeNode = this.root) {
        if (treeNode.left.root == deletedNodeValue) {
            treeNode.left = childNode;
            return true;
        } else  if (treeNode.right.root == deletedNodeValue) {
            treeNode.right = childNode;
            return true;
        } else {
            if (treeNode.root < value) {
                return this.connectToParent(childNode, deletedNodeValue, treeNode.right);
            } else {
                return this.connectToParent(childNode, deletedNodeValue, treeNode.left);
            }
            
        }
    }

    findClosestValueNode = function(value, originalNode, treeNode = this.root) {
        if (treeNode != originalNode) {
            if (value == treeNode.root) {
                return treeNode;
            }

            if (treeNode.root > value && treeNode.left != null && Math.abs(treeNode.left.root - value) < Math.abs(treeNode.root - value)) {
                return this.findClosestValueNode(value, originalNode, treeNode.left);
            } else if (treeNode.right != null && Math.abs(treeNode.right.root - value) < Math.abs(treeNode.root - value)) {
                return this.findClosestValueNode(value, originalNode, treeNode.right);
            } else {
                return treeNode;
            }
        } else {
            if (treeNode.root > value && treeNode.left != null) {
                return this.findClosestValueNode(value, originalNode, treeNode.left);
            } else if (treeNode.right != null) {
                return this.findClosestValueNode(value, originalNode, treeNode.right);
            } else {
                return treeNode;
            }
        }

    }

    changeNodeValue = function(value, closest = 0,){
        //know what node to delete
        //look for value closest to deleted node
        //save closest value
        //delete node with that value
        //change value of a node with want to delete, to value of a node just deleted
    }
    deleteItem = function (value, treeNode = this.root) {
        if (treeNode.root == value) {
            //delete node
            console.log(this.findClosestValueNode(value, treeNode));
            console.log("^L");
            if (treeNode.left == null && treeNode.right == null) {
                return this.deleteParentConnection(value, this.root);
            } else if (treeNode.left == null) { //if one branch is null and the other connected
                return this.connectToParent(treeNode.right, value);
            } else if (treeNode.right == null) { //if one branch is null and the other connected
                return this.connectToParent(treeNode.left, value);
            } else {

            }
        } else if (treeNode.root < value) {
            return this.deleteItem(value, treeNode.right);
        } else {
            return this.deleteItem(value, treeNode.left);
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
tree.insert(17);
tree.insert(2);
tree.deleteItem(23);
console.log(prettyPrint(tree.root));