export class MinHeap{
    constructor(compareFn){
        this.heap = [];
        this.compareFn = compareFn;
    }

    size(){
        return this.heap.length;
    }

    isEmpty(){
        return this.heap.length === 0;
    }

    insert(item){
        this.heap.push(item);
        this.bubbleUp(this.heap.length-1);
    }

    bubbleUp(index){
        while(index>0){
            const parentIndex = Math.floor((index -1)/2);

            if(this.compareFn(this.heap[index], this.heap[parentIndex]) >= 0)
                break;

            //swap
            [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
            index = parentIndex;
        }
    }

    //moves the index item downward at its correct position
    bubbleDown(index){
        const length = this.heap.length;

        while(true){
            const leftIdx = 2*index+1;
            const rightIdx = 2*index+2;

            let smallest = index;
            if(leftIdx < length && this.compareFn(this.heap[leftIdx], this.heap[smallest]) < 0){
                smallest = leftIdx;
            }
            if(rightIdx < length && this.compareFn(this.heap[rightIdx], this.heap[smallest]) < 0){
                smallest = rightIdx;
            }

            if(smallest === index)
                break;

            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            index = smallest;
        }
    }

    extractMin(){
        if(this.isEmpty())
            return null;

        const min = this.heap[0];
        const last = this.heap.pop();

        if(this.heap.length > 0){
            this.heap[0] = last;
            this.bubbleDown(0);
        }

        return min;
    }
}