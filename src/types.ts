/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  marks: number;
  course: string; // Course/Render Category
  imageUrl?: string;
  avatarColor?: string;
  createdAt: number;
}

export interface Project {
  id: string;
  number: string;
  category: string;
  name: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  description: string;
}
