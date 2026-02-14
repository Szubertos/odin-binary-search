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
        if (treeNode.left != null) {
            if (treeNode.left.root == value) {
                treeNode.left = null;
                return true;
            }
        }


        if (treeNode.right != null) {
            if (treeNode.right.root == value) {
            treeNode.right = null;
            return true;
        }
    }

        if (treeNode.root < value) {
            this.deleteParentConnection(value, treeNode.right);
        } else {
            this.deleteParentConnection(value, treeNode.left);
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
            if (treeNode.root < deletedNodeValue) {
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
        if (treeNode != null) {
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
}

    printNode = function (treeNode) {
        console.log(treeNode.root);
    }

    levelOrderForEach = function (callback, treeNode = this.root) {  
        if (callback == null || callback == undefined) {
            throw Error;
        }     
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
        if (callback == null || callback == undefined) {
            throw Error;
        }
        callback(treeNode);
        if (treeNode.left != null) {
            this.preOrderForEach(callback, treeNode.left);
        };
        if (treeNode.right != null) {
            this.preOrderForEach(callback, treeNode.right);
        }
    }

    inOrderForEach = function(callback, treeNode = this.root) {
        if (callback == null || callback == undefined) {
            throw Error;
        }
        if (treeNode.left != null) {
            this.preOrderForEach(callback, treeNode.left);
        };
        callback(treeNode);
        if (treeNode.right != null) {
            this.preOrderForEach(callback, treeNode.right);
        }
    }

    postOrderForEach = function(callback, treeNode = this.root) {  
        if (callback == null || callback == undefined) {
            throw Error;
        }
        if (treeNode.left != null) {
            this.preOrderForEach(callback, treeNode.left);
        };
        if (treeNode.right != null) {
            this.preOrderForEach(callback, treeNode.right);
        }
        callback(treeNode);
    }
    calcHeight = function(treeNode, index = 0){
        if (treeNode.left == null && treeNode.right == null) {
            return index;
        } else {
            index++;
            let a = 0;
            let b = 0;
            if (treeNode.left != null) {
                console.log(index + " -------- " + treeNode.left.root);
                a = this.calcHeight(treeNode.left, index);
                console.log(a);
            }
            if (treeNode.right != null) {
                console.log(index + " -------- " + treeNode.right.root);
                b = this.calcHeight(treeNode.right, index);
                console.log(b);
            }
            if (a>b) {
                return a;
            } else {
                return b;
            }
        }
    };

    height = function(value, treeNode = this.root) {
        if (value == treeNode.root) {
            console.log(treeNode);
            console.log("calcheight");
            return this.calcHeight(treeNode);
        } else {
            let a = 0;
            let b = 0;
            if (treeNode.left != null && treeNode.left != undefined) {
                a = this.height(value, treeNode.left);                
            }

            if (treeNode.right != null && treeNode.right != undefined) {
                b = this.height(value, treeNode.right);
            }
            if (a>b) {
                return a;
            } else {
                return b;
            }
        }
    }

    depth = function(value, index = 0, treeNode=this.root) {
        if (value == treeNode.root) {
            return index;
        } else {
            index++;
            if (treeNode.left != null && treeNode.left != undefined) {
                let a = this.depth(value, index, treeNode.left);
                if (a>0) {
                    return a;
                }
            }

            if (treeNode.right != null && treeNode.right != undefined) {
                let b = this.depth(value, index, treeNode.right);
                if (b>0) {
                    return b;
                }
            }
        }
    }
    isBalanced = function() {
        let arr = this.isBalancedSearch();
        if (arr.length < 1) {
            return false;
        }
        let a = arr[0];
        for (let i=0; i<arr.length; i++) {
            if (a != arr[i]) {
                return false;
            }
        }
        return true;
    }
    isBalancedSearch = function(treeNode = this.root, index = 0, arr=[]){
        if (treeNode.left == null && treeNode.right == null) {
            arr.push(index);
            return arr;
        } else {
            index++;
            let a = 0;
            let b = 0;
            if (treeNode.left != null) {
                a = this.isBalancedSearch(treeNode.left, index, arr);
            }
            if (treeNode.right != null) {
                b = this.isBalancedSearch(treeNode.right, index, arr);
            }
            return a, b;
        }
    }

    buildTree = function(arr, start = 0, end = arr.length-1) {
        if (start > end) return null;
        let mid = start + Math.floor((end - start) / 2);
        const rootNode = new Node(arr[mid]);
        rootNode.left = buildTree(arr, start, mid -1);
        rootNode.right = buildTree(arr, mid+1, end);
        return rootNode;
}

    rebalance = function(treeNode = this.root, newArr=[]) {
        if (treeNode.root != null) {
            newArr.push(treeNode.root);
        }
        if (treeNode.left != null) {
            this.rebalance(treeNode.left, newArr);
        }
        if (treeNode.right != null) {
            this.rebalance(treeNode.right, newArr);
        }
        const newTree = new Tree(this.buildTree(newArr));
        this.root = newTree.root;
        return true;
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


const randomNumberArray = function(maxnumber, quantity) {
    arr = [];
    for (let i=0; i < quantity; i++) {
        arr.push(Math.floor(Math.random()*maxnumber));
    }
    return arr;
}
let newArr = randomNumberArray(100, 24);
newArr.sort(function(a, b){return a - b});
const tree = new Tree(buildTree(newArr));
console.log(tree.isBalanced());
///tree.preOrderForEach(tree.printNode);
///tree.inOrderForEach(tree.printNode);
///tree.postOrderForEach(tree.printNode);
tree.insert(134);
tree.insert(167);
tree.insert(189);
tree.insert(195);
tree.deleteItem(195);
tree.deleteItem(98);
console.log(tree.isBalanced());
tree.rebalance();
console.log(tree.isBalanced());
///tree.preOrderForEach(tree.printNode);
///tree.inOrderForEach(tree.printNode);
///tree.postOrderForEach(tree.printNode);
prettyPrint(tree.root);