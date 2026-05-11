import { AppNotification } from '@/types';
import { Log } from '@/middleware/logger';

export class NotificationMinHeap {
  private heap: AppNotification[] = [];
  private maxSize: number;

  constructor(maxSize: number = 10) {
    this.maxSize = maxSize;
    Log('frontend', 'debug', 'service', `Initialized Priority Queue with size ${maxSize}`);
  }

  private getParentIndex(i: number): number {
    return Math.floor((i - 1) / 2);
  }

  private getLeftChildIndex(i: number): number {
    return 2 * i + 1;
  }

  private getRightChildIndex(i: number): number {
    return 2 * i + 2;
  }

  private swap(i: number, j: number): void {
    const temp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = temp;
  }

  private heapifyUp(index: number): void {
    let currentIndex = index;
    while (
      currentIndex > 0 &&
      this.heap[currentIndex].priorityScore < this.heap[this.getParentIndex(currentIndex)].priorityScore
    ) {
      this.swap(currentIndex, this.getParentIndex(currentIndex));
      currentIndex = this.getParentIndex(currentIndex);
    }
  }

  private heapifyDown(index: number): void {
    let currentIndex = index;
    const size = this.heap.length;

    while (this.getLeftChildIndex(currentIndex) < size) {
      let smallerChildIndex = this.getLeftChildIndex(currentIndex);
      const rightChildIndex = this.getRightChildIndex(currentIndex);

      if (
        rightChildIndex < size &&
        this.heap[rightChildIndex].priorityScore < this.heap[smallerChildIndex].priorityScore
      ) {
        smallerChildIndex = rightChildIndex;
      }

      if (this.heap[currentIndex].priorityScore <= this.heap[smallerChildIndex].priorityScore) {
        break;
      }

      this.swap(currentIndex, smallerChildIndex);
      currentIndex = smallerChildIndex;
    }
  }

  public insert(notification: AppNotification): void {
    if (this.heap.length < this.maxSize) {
      this.heap.push(notification);
      this.heapifyUp(this.heap.length - 1);
    } else if (notification.priorityScore > this.heap[0].priorityScore) {
      // Replace root if new element is larger
      this.heap[0] = notification;
      this.heapifyDown(0);
    }
  }

  public getTopNotifications(): AppNotification[] {
    // Return a sorted copy (descending order)
    return [...this.heap].sort((a, b) => b.priorityScore - a.priorityScore);
  }

  public setMaxSize(newSize: number): void {
    this.maxSize = newSize;
    Log('frontend', 'info', 'service', `Updated Priority Queue max size to ${newSize}`);
    
    // If we reduced the size, rebuild the heap keeping only the top newSize elements
    if (this.heap.length > newSize) {
      const allElements = [...this.heap].sort((a, b) => b.priorityScore - a.priorityScore);
      this.heap = [];
      for (const el of allElements.slice(0, newSize)) {
        this.insert(el);
      }
    }
  }


  public clear(): void {
    this.heap = [];
  }
}
