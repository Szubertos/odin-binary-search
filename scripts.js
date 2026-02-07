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

    findClosestValueNode = function(treeNode) {
        if (treeNode.left == null) {
            return treeNode.root;
        } else {
            return this.findClosestValueNode(treeNode.left);
        }
    }

    changeNodeValue = function(node, closest = 0){
        //know what node to delete
        //look for value closest to deleted node
        //save closest value
        closest = this.findClosestValueNode(node.right);
        //delete node with that value
        this.deleteItem(closest, this.root);
        //change value of a node with want to delete, to value of a node just deleted
        node.root = closest;
    }

    deleteItem = function (value, treeNode = this.root) {
        if (treeNode.root == value) {
            //delete node
            if (treeNode.left == null && treeNode.right == null) {
                return this.deleteParentConnection(value, this.root);
            } else if (treeNode.left == null) { //if one branch is null and the other connected
                return this.connectToParent(treeNode.right, value);
            } else if (treeNode.right == null) { //if one branch is null and the other connected
                return this.connectToParent(treeNode.left, value);
            } else {
                return this.changeNodeValue(treeNode);
            }
        } else if (treeNode.root < value) {
            return this.deleteItem(value, treeNode.right);
        } else {
            return this.deleteItem(value, treeNode.left);
        }
    }

    printNode = function (treeNode) {
        console.log(treeNode.root);
    }

    levelOrderForEach = function (callback, treeNode = this.root) {       
        /*if (treeNode == null) {
            return false;
        } else {
            callback(treeNode.root);
            const a = this.levelOrderForEach(callback, treeNode.left);
            const b = this.levelOrderForEach(callback, treeNode.right);
            return a, b;
        }*/
        
        let cont = true;
        let arr=[];
        arr.push(this.root);
        let currentLevel=[];
        currentLevel[0] = this.root;
        let nextLevel=[];

        while(cont) {
            for (let i=0; i<currentLevel.length; i++) {
                if (currentLevel[i].left != null) {
                    arr.push(currentLevel[i].left);
                    nextLevel.push(currentLevel[i].left);
                }
                if (currentLevel[i].right != null) {
                    arr.push(currentLevel[i].right);
                    nextLevel.push(currentLevel[i].right);
                }
            }
            if (currentLevel.length == 0) {
                cont = false;
            }
            currentLevel = nextLevel;
            nextLevel = [];
        }
        for (let i=0; i<arr.length; i++) {
            callback(arr[i]);
        }
    }

    preOrderForEach = function(callback, treeNode = this.root) {
        callback(treeNode);
        if (treeNode.left != null) {
            this.preOrderForEach(callback, treeNode.left);
        };
        if (treeNode.right != null) {
            this.preOrderForEach(callback, treeNode.right);
        }
    }

    inOrderForEach = function(callback, treeNode = this.root) {
        if (treeNode.left != null) {
            this.preOrderForEach(callback, treeNode.left);
        };
        callback(treeNode);
        if (treeNode.right != null) {
            this.preOrderForEach(callback, treeNode.right);
        }
    }

    postOrderForEach = function(callback, treeNode = this.root) {  
        if (treeNode.left != null) {
            this.preOrderForEach(callback, treeNode.left);
        };
        if (treeNode.right != null) {
            this.preOrderForEach(callback, treeNode.right);
        }
        callback(treeNode);
    }

    height = function(value, index = 0, treeNode=this.root) {
        if (value == treeNode.root) {
            return index;
        } else {
            index++;
            if (treeNode.left != null && treeNode.left != undefined) {
                let a = this.height(value, index, treeNode.left);
                if (a>0) {
                    return a;
                }
            }

            if (treeNode.right != null && treeNode.right != undefined) {
                let b = this.height(value, index, treeNode.right);
                if (b>0) {
                    return b;
                }
            }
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
prettyPrint(tree.root);
console.log(tree.height(6345));