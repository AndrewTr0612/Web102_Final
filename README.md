# Web Development Final Project - *ComicHub*

Submitted by: **Thien An Truong**

This web app: **ComicHub is a modern blog-style platform for comic book enthusiasts to share reviews, recommendations, and engage in discussions about their favorite comic books and graphic novels. Built with React, Vite, and Supabase, it features a beautiful 16:9 card layout, user authentication, and real-time interactions.**

Time spent: **6** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Web app includes a create form that allows the user to create posts**
  - [x] Form requires users to add a post title
  - [x] Forms have the option for users to add: 
    - [x] additional textual content
    - [x] an image added as an external image URL
- [x] **Web app includes a home feed displaying previously created posts**
  - [x] Web app includes home feed displaying previously created posts
  - [x] By default, each post on the posts feed shows:
    - [x] creation time
    - [x] title 
    - [x] upvotes count
  - [x] Clicking on a post directs the user to a new page for the selected post
- [x] **Users can view posts in different ways**
  - [x] Users can sort posts by either:
    - [x] creation time
    - [x] upvotes count
  - [x] Users can search for posts by title
- [x] **Users can interact with each post in different ways**
  - [x] The app includes a separate post page for each created post when clicked, where any additional information is shown, including:
    - [x] content
    - [x] image
    - [x] comments
  - [x] Users can leave comments underneath a post on the post page
  - [x] Each post includes an upvote button on the post page
    - [x] Each click increases the post's upvotes count by one
    - [x] Users can upvote any post any number of times

- [x] **A post that a user previously created can be edited or deleted from its post pages**
  - [x] After a user creates a new post, they can go back and edit the post
  - [x] A previously created post can be deleted from its post page

The following **optional** features are implemented:

- [x] **Web app implements pseudo-authentication**
  - [x] Upon launching the web app, the user is assigned a random user ID with username
  - [x] User ID is associated with all posts and comments that they make and displayed on them
  - [x] Only the original user author of a post can update or delete it
- [x] **Users can customize the interface**
  - [x] Users can select the color scheme (Light, Dark, Blue, Green, Purple themes)
  - [x] Users can toggle showing/hiding content and images of each post on the home feed
  - [x] Settings panel with modern toggle switches
- [x] **Users can add more characteristics to their posts**
  - [x] Users can set flags such as "Question", "Review", "Discussion", or "Opinion" while creating a post
  - [x] Users can filter posts by flags on the home feed
- [x] **Web app displays a loading animation whenever data is being fetched**
  - [x] Custom loading component with animated spinner

The following **additional** features are implemented:

- [x] **Modern Blog Design**: Professional 16:9 card layout with hover effects and smooth animations
- [x] **Gradient UI**: Beautiful purple gradient theme throughout the navbar and buttons
- [x] **User Avatars**: Auto-generated user avatars using DiceBear API
- [x] **Responsive Navigation**: Sticky navbar with active link indicators
- [x] **Settings Dropdown**: Positioned dropdown panel for user preferences
- [x] **Modal Improvements**: Enhanced login modal with close button and better UX
- [x] **Separated CSS Architecture**: Clean separation of concerns with dedicated CSS files for each component
- [x] **Dark Theme Support**: Full dark mode implementation across all components
- [x] **Post Meta Information**: Author info and timestamps displayed on each card
- [x] **Enhanced Typography**: Larger, more readable text with improved hierarchy

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='./public/demo.gif' title='Video Walkthrough' width='100%' alt='Video Walkthrough' />

GIF created with [Kap](https://getkap.co/) for macOS

## Notes

### Challenges Encountered

- **CSS Import Order**: Had to resolve PostCSS `@import` statement ordering issues by moving component imports before Tailwind directives
- **Modal Positioning**: Fixed input box overflow issues by implementing proper box-sizing and container constraints
- **Dropdown Alignment**: Implemented fixed positioning for Settings dropdown to align properly below the navbar button
- **16:9 Aspect Ratio**: Created CSS-based aspect ratio containers for consistent card image display
- **Theme Consistency**: Ensured all components support dark mode and custom color schemes
- **Responsive Design**: Balanced desktop and mobile layouts for optimal viewing experience

## Tech Stack

- **Frontend**: React 19, JavaScript (ES6+)
- **Build Tool**: Vite 7.2
- **Routing**: React Router DOM 6
- **Styling**: Tailwind CSS 3 + Custom CSS Modules
- **Database**: Supabase (PostgreSQL)
- **State Management**: React Context API + Hooks
- **Authentication**: Custom pseudo-authentication system
- **UI/UX**: Custom gradient design with CSS animations

## License

    Copyright 2025 [Your Name]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
