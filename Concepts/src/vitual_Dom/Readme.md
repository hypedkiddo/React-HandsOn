DOM — Document Object Model

The DOM is the browser's representation of an HTML page as a tree of objects.

Consider for example this html code

<div>
  <h1>Hello</h1>
  <p>Welcome</p>
</div>

Then browser will reperesent it roughly like

        div
       /   \
     h1     p
     |      |
   Hello  Welcome

Question ---> Why to represent every element there as tree of object?
 Because every element in html has set of properties  and methods just like a java class ,for eg className,innerText etc so it is necessary to represent it as a tree of Object.


 The Problem and the Solution

Changing the DOM can be relatively expensive, especially when many elements need to be updated.

Imagine a page with 10,000 elements and you change only one small piece of text. Its like when one small part changes whole page reloads,very much costly operation right.

This is where React's Virtual DOM comes in.

In Simple English if I need to explain..
    React's virtual DOM,is a  lightweight copy of real DOM that react keeps in memory ,so Instead of reloading the whole page
    React with the help of diffing algorithm identifies the part of the DOM that is changed and change only that,instead of changing the whole DOM

Old                 New

div                 div
├── h1              ├── h1
│   └── Hello       │   └── Hi       ← changed
│
└── p               └── p
    └── Welcome         └── Welcome  ← same


By diffing algorithm react realizes that  Only h1's text changed.

 instead of replacing the entire <div>, React can update the necessary DOM part.


Concept of Recouncilation:-

Reconciliation is the process through which React determines which components require updates whenever there is a change in the application’s state or props. By leveraging a virtual DOM, React minimizes direct modifications to the actual DOM, resulting in enhanced performance and a smoother user experience.





