'use strict';
// there are 2 ways
// first way => old school one
const btnScrollTo = document.querySelector('.btn--scroll-to');
// console.log(btnScrollTo);
const section1 = document.querySelector('#section--1');
// console.log(section1);

// Modal window
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const nav = document.querySelector('.nav');

const tabs = document.querySelectorAll('.operations__tab');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabsContent = document.querySelectorAll('.operations__content');

/*
==============
==============
==============
*/

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

// Modern  way
btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

// old school way
// for (let i = 0; i < btnsOpenModal.length; i++)
//   btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

/*
====================
====================
====================
*/
// Button Scroll
// 200. Implementing Smooth Scrolling

btnScrollTo.addEventListener('click', function (event) {
  event.preventDefault();
  // at first one we need to get the coordinates that we want to scroll to
  const s1coords = section1.getBoundingClientRect();
  // when we click we get dom rectangle
  // console.log(s1coords);
  // target the element what we click it
  // console.log(event.target);
  // actually top is always the same as y and left is always the same as x
  // console.log(event.target.getBoundingClientRect());
  // get the current scroll position
  // pageXOffset , pageYOffset are deprecated use => scrollX , scrollY
  // console.log('Current Scroll (X/Y)', window.scrollX, window.scrollY);
  // WE can read the height and width of the viewport
  // console.log(
  //   'Height/Width viewPort',
  //   document.documentElement.clientHeight,
  //   document.documentElement.clientWidth
  // );
  // Scrolling
  // window.scrollTo(left position, top position)
  // we absolute determined the position relative in document not the viewport => current position + current scroll
  // window.scrollTo(
  //   s1coords.left + window.scrollX,
  //   s1coords.top + window.scrollY
  // );

  // make it better => nice and smooth
  // pass an object instead of arguments
  // this is old school way that we need do the math that we need to implement the functionality => sometimes it does not work
  // window.scrollTo({
  //   left: s1coords.left + window.scrollX,
  //   top: s1coords.top + window.scrollY,
  //   behavior: 'smooth',
  // });

  // the modern way => way number 2
  // take the element that want to scroll to
  section1.scrollIntoView({ behavior: 'smooth' });
});

/*
=================
=================
=================
*/
//204 event delegation => implement page navigation
// this will return a node list
/*
  1- put the id in href in html
  2- read the href from html in js
*/
// inefficient way because if we have 1000 element we will put the same event (copies of the same callback function) for 1000 element ..etc (not good for performance) ==> the better way to do this is to use event delegation we use the fact that events bubble up we do that by putting the eventlistener on a common parent of all the element
// document.querySelectorAll('.nav__link').forEach(el => {
//   el.addEventListener('click', function (event) {
//     event.preventDefault();
//     // console.log('LINK');
//     // implement smooth scrolling
//     // getAttribute('href') => we need the element itself not the url absolute | it looks like a selector already
//     const id = this.getAttribute('href');
//     console.log(id);
//     const section = document.querySelector(id);
//     section.scrollIntoView({ behavior: 'smooth' });
//   });
// });
// event delegation way  ==> efficient way
/*
 1- add the eventListener to the common parent of all the element what we interested in

 2- determine what  element originated the event


*/

document
  .querySelector('.nav__links')
  .addEventListener('click', function (event) {
    event.preventDefault();
    // to figure out where the event is happen it stored in target attribute
    // console.log(event.target);

    // Matching Strategy
    if (event.target.classList.contains('nav__link')) {
      const id = event.target.getAttribute('href');
      // console.log(id);
      const section = document.querySelector(id);
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });

/*
=================
=================
=================
*/

// 206. Building a Tabbed Component

// bad practice => what if we had 200 tabs we need 200 copies off callback function so it effect on performance
// tabs.forEach(tab =>
//   tab.addEventListener('click', function () {
//     console.log('TAB');
//   }),
// );

// use event Delegation

tabsContainer.addEventListener('click', function (event) {
  event.preventDefault();
  const clicked = event.target.closest('.operations__tab');
  // console.log(clicked);
  // to ignore click in the container ==> Guard Clause => more modern looks a bit nicer
  if (!clicked) return;

  // Remove Active Classes
  tabsContent.forEach(content =>
    content.classList.remove('operations__content--active'),
  );
  tabs.forEach(tab => tab.classList.remove('operations__tab--active'));
  clicked.classList.add('operations__tab--active');
  // Active Tab
  // make tabs down when click on another one
  // Activate the Content Area
  // const number = +clicked.dataset.tab;
  // console.log(number);

  // console.log(clicked.dataset);
  const contentTabClicked = document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
});
/*
=================
=================
=================
*/

// 208. Implementing a Sticky Navigation: The Scroll Event
// ro implement this we need to use scroll event it available on window
//  scroll event is not be efficient you should really avoided
// const initialCoordinates = section1.getBoundingClientRect();
// console.log(initialCoordinates);
// window.addEventListener('scroll', function () {
//   // we need to calculated dynamically ==> it is change by view port  size
//   // console.log(event);
//   // console.log(window.scrollY);

//   // not efficient way
//   if (window.screenY > initialCoordinates.top) {
//     nav.classList.add('sticky');
//   } else {
//     nav.classList.remove('sticky');
//   }
// });
/*
=================
=================
=================
*/
// 209. A Better Way: The Intersection Observer API
// IntersectionObserver(callback function , object of options)
// it is cleaner to have them separately
// this callback function here will get called each time that the observed element so our target element here(section1) is intersecting the root element at the threshold that we defined
// const observerCallBack = function (entries, observer) {
//   //  entries ==> an array for threshold of entries
//   entries.forEach(entry => {
//     console.log(entry);
//   });
// };
// const observerOptions = {
//   // root => the target which is intersecting
//   root: null, // intersecting to the all current view port

//   threshold: [0, 0.2], // precentage of intersection with observer callback will be called
// };
// const observer = new IntersectionObserver(observerCallBack, observerOptions);
// // use observer to observe the certain target
// // observer.observe(target element)
// observer.observe(section1);
const header = document.querySelector('.header');
// calc the height of nav dynamically
const navHeight = nav.getBoundingClientRect().height;
// console.log(navHeight);
const stickyNav = function (entries) {
  // we will not define the observer because we do not need it
  // get the first element
  const [entry] = entries;
  // console.log(entry);
  // start to add the logic
  if (!entry.isIntersecting) {
    nav.classList.add('sticky');
  } else {
    nav.classList.remove('sticky');
  }
};
const headerObserver = new IntersectionObserver(stickyNav, {
  root: null, // because we interesting the all view port
  threshold: 0,

  rootMargin: `-${navHeight}px`, // 90 pixels that applied when reach outside our target element => em , rem , % does not work
});
headerObserver.observe(header);
/*
=================
=================
=================
*/
// 212. Lazy Loading Images ==> great for performance
// selecting the elements which have property of data-src
const imgTargets = document.querySelectorAll('img[data-src]');

// console.log(imgTargets);
const loadImg = function (entries, observer) {
  const [entry] = entries;
  // console.log(entry);
  if (!entry.isIntersecting) return;

  // replace the src with data-src ==> works behind the scenes
  //dataset => special data properties are stored in it
  entry.target.src = entry.target.dataset.src;

  // entry.target.classList.remove('lazy-img'); // it removes very fast and it is bad
  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });
  observer.unobserve(entry.target);
};
const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

imgTargets.forEach(img => imgObserver.observe(img));
/*
=================
=================
=================
*/

// 213. Building a Slider Component: Part 1
const slider = function () {
  const slides = document.querySelectorAll('.slide');
  // console.log(slides);
  // const slider = document.querySelector('.slider');
  let currentSlide = 0;
  const maxSlides = slides.length;
  // console.log(slider);
  const btnLeft = document.querySelector('.slider__btn--left');
  const btnRight = document.querySelector('.slider__btn--right');

  const dotContainer = document.querySelector('.dots');

  const createDots = function () {
    slides.forEach(function (_, index) {
      dotContainer.insertAdjacentHTML(
        'beforeend',
        `<button class ="dots__dot" data-slide = "${index}"></button>`,
      );
    });
  };

  const activateDot = function (slide) {
    const allDots = document.querySelectorAll('.dots__dot');
    allDots.forEach(dot => dot.classList.remove('dots__dot--active'));
    // add it by data Attribute
    const currentActivateDot = document.querySelector(
      `.dots__dot[data-slide="${slide}"]`,
    );
    currentActivateDot.classList.add('dots__dot--active');
  };
  // slider.style.transform = 'scale(0.3) translateX(-120px)';
  // slider.style.overflow = 'visible';
  // slides.forEach((slide, index) => {
  //   // 0% , 100% , 200% , 300%
  //   slide.style.transform = `translate(${100 * index}%)`;
  // });
  const goToSlide = function (slide) {
    slides.forEach((s, index) => {
      // -100% , 0% , 100% , 200%
      s.style.transform = `translate(${100 * (index - slide)}%)`;
    });
  };

  // Next Slide
  const nextSlide = function () {
    if (currentSlide === maxSlides - 1) {
      currentSlide = 0;
    } else {
      currentSlide++;
    }

    goToSlide(currentSlide);
    activateDot(currentSlide);
  };
  const init = function () {
    goToSlide(0);
    createDots();
    activateDot(0);
  };

  init();

  btnRight.addEventListener('click', nextSlide);

  // Prev Slides
  const prevSlide = function () {
    if (currentSlide === 0) {
      currentSlide = maxSlides - 1;
    } else {
      currentSlide--;
    }
    goToSlide(currentSlide);
    activateDot(currentSlide);
  };
  btnLeft.addEventListener('click', prevSlide);

  /*
=================
=================
=================
*/
  // 214. Building a Slider Component: Part 2

  document.addEventListener('keydown', function (event) {
    // console.log(event);
    if (event.key === 'ArrowRight') nextSlide();
    // using short circuiting
    event.key === 'ArrowLeft' && prevSlide();
  });

  dotContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      currentSlide = Number(e.target.dataset.slide);
      goToSlide(currentSlide);
      activateDot(currentSlide);
    }
  });
};
slider();
/*
=================
=================
=================
*/
// 210. Revealing Elements on Scroll
const allSections = document.querySelectorAll('.section');
const revealSection = function (entries, observer) {
  //build the logic
  // console.log(entries);
  // const [entry] = entries;
  // console.log(entry);
  // using guard clause
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
};
const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});
/*
=================
=================
=================
*/
// 207. Passing Arguments to Event Handlers => menu fade animation
// Menu Fade Animation

//  mouseenter => does not bubble
// mouseover => does bubble  so we can use event delegation
// mouseenter => the opposite mouseleave
// mouseover => the opposite mouseout

// the event handler can always have 1  real parameter => e parameter
//  if you want to pass much than one parameter use this keyword
const handleHover = function (event) {
  // by default the this keyword is the same to currentTarget
  // console.log(this, event.currentTarget);
  // console.log(event.target);
  if (event.target.classList.contains('nav__link')) {
    const hoveredLink = event.target;
    // we need to select the sibling
    const siblings = hoveredLink.closest('.nav').querySelectorAll('.nav__link');
    // console.log(siblings);
    const logo = hoveredLink.closest('.nav').querySelector('img');
    // console.log(logo);
    siblings.forEach(element => {
      if (element !== hoveredLink) {
        // this => our opacity
        element.style.opacity = this;
      }
      logo.style.opacity = this;
    });
  }
};
// also we can use bind method that creates the copy of the function
// bind return a new function
// passing "argument"(not really argument) into Handler
nav.addEventListener(
  'mouseover',
  handleHover.bind(0.5),
  // function (event) {
  //   handleHover(event, 0.5);
  // },
  // function (event) {
  // console.log(event.target);
  // if (event.target.classList.contains('nav__link')) {
  //   const hoveredLink = event.target;
  //   // we need to select the sibling
  //   const siblings = hoveredLink.closest('.nav').querySelectorAll('.nav__link');
  //   console.log(siblings);
  //   const logo = hoveredLink.closest('.nav').querySelector('img');
  //   console.log(logo);
  //   siblings.forEach(element => {
  //     if (element !== hoveredLink) {
  //       element.style.opacity = 0.5;
  //     }
  //     logo.style.opacity = 0.5;
  //   });
  // }
);
nav.addEventListener(
  'mouseout',
  handleHover.bind(1),
  // function (event) {
  //   if (event.target.classList.contains('nav__link')) {
  //     const hoveredLink = event.target;
  //     // we need to select the sibling
  //     const siblings = hoveredLink.closest('.nav').querySelectorAll('.nav__link');
  //     console.log(siblings);
  //     const logo = hoveredLink.closest('.nav').querySelector('img');
  //     console.log(logo);
  //     siblings.forEach(element => {
  //       if (element !== hoveredLink) {
  //         element.style.opacity = 1;
  //       }
  //       logo.style.opacity = 1;
  //     });
  //   }
);
/*
=================
=================
=================
*/
// 198. Selecting, Creating, and Deleting Elements
// Selecting Elements
// select the whole html document
// console.log(document.documentElement);
// console.log(document.head);
// console.log(document.body);
// const header = document.querySelector('.header');
// // the most used ways of selecting elements
// const allSections = document.querySelectorAll('.section');
// console.log(allSections);
// // we do not need selector like . it is only in querySelector
// document.getElementById('section--1');

// get all elements that named button
// this method returns html collection that is deferent than NodeList
//  html collection => life collection => that means if the DOM changes the collection will change update automatically also
// note that the same does not happen with the Nodelist
// const allButtons = document.getElementsByTagName('button');
// console.log(allButtons);

// // also returns life HTML Collection
// console.log(document.getElementsByClassName('btn'));

// Creating and Inserting Elements
// .insertAdjacentHTML =>quick and easy way of creating elements

// document.createElement(the string tag that we want to create)
// const message = document.createElement('div');
// console.log(message);
// message.classList.add('cookie-message');
// read & set content ==> textContent | innerHTML
// message.textContent = `We Use Cookies For Improving Functionality and Analytics.`;
// message.innerHTML = `We Use Cookies For Improving Functionality and Analytics.<button class="btn btn--close-cookie">Got it!</button>`;
// insert that element into the dom
// prepend => add the element in the first child

// header.prepend(message);
// append => add it in the last child
// it can not be in the multiple places in the dom at the same time
// you can use append after prepend to move the element
// header.append(message);
// if we need multiple copies
// take a  copy the first element  first => all the child elements will also be copied
// header.append(message.cloneNode(true));
// add it as a sibling way
// header.before(message);
// header.after(message);

// Delete Elements
// document
// .querySelector('.btn--close-cookie')
// .addEventListener('click', function () {
//   // you do not have to select the message again because it is save in the memory already
//   // very recent method => remove
//   // message.remove();
//   // after remove method => we need to select the parent and remove his child => this process called Dom Traversing
//   message.parentElement.removeChild(message);
// });

/*
  ===================
  ===================
  ===================
  */

// 199. Styles, Attributes and Classes
// keep Working in cookie banner
// Styles
// remember that styles set directly to the dom => inline style
//element.style.propertyName
// message.style.backgroundColor = '#37383d';
// message.style.width = '120%';

// does not work
// console.log(message.style.height);
// console.log(message.style.color);

// it work
// console.log(message.style.backgroundColor);
// getComputedStyle=> the real style that is appears on the page and even we do not declare it on CSS
// console.log(getComputedStyle(message).color);
// console.log(getComputedStyle(message).height);

// parseInt => take the number from string
// message.style.height =
//   Number.parseFloat(getComputedStyle(message).height) + 30 + 'px';

// CSS Custom Properties => like variable

// document.documentElement.style.setProperty('--color-primary', 'orangered  ');

// ATTRIBUTES
// const logo = document.querySelector('.nav__logo');
// // standard properties => it works
// console.log(logo.alt);
// // console.log(logo.src);
// console.log(logo.className);
// set attributes
// logo.alt = 'Beautiful Minimalist Logo';
// console.log(logo.alt);
// non-standard => not working
// console.log(logo.designer); // undefined
// make it working
// console.log(logo.getAttribute('designer'));
// logo.setAttribute('company', 'Bankist');

// console.log(logo.src); // a absolute version
// console.log(logo.getAttribute('src')); // relative version ==> make sure to use this one not the above
// const link = document.querySelector('.nav__link--btn ');
// console.log(link.href);
// console.log(link.getAttribute('href'));
// // special type of attributes => DATA Attributes => starts with word (data)
// console.log(logo.dataset.versionNumber); // always stored in dataset object

// CLASSES
// you can add multiple classes
// logo.classList.add('c', 'j', 'k');
// logo.classList.remove('c', 'j ');
// logo.classList.toggle('c');
// logo.classList.contains('c'); // not includes
// set class name
// do not use this => will override all the existing classes
// logo.className = 'jonas';

/*
====================
====================
====================
*/
// 201. Types of Events and Event Handlers
// Event => is a signal that is generated by a certain dumb node (signal => the something that happen)
// mouse enter event
// const h1 = document.querySelector('h1');
// console.log(h1);
// two more ways for listing for events
// mouseenter => it little bit the same hover event in css
// h1.addEventListener('mouseenter', function () {
//   alert('addEventListener: Great! You are reading the heading :D');
// });
// });
//  all events we interested in the events (mouse , keyboard)
// https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events

//  another way to attach the event in elements => set the property directly into the element

//  old school the modern way in that today => addEventListener
// addEventListener can we change the function  comfortably but the old school when we change the function the second one override the first one
// h1.onmouseenter = function () {
//   alert('onmouseenter: Great! You are reading the heading :D');
// };
// remove the event handler
// first we export the function name

// const alertH1 = function () {
//   alert('addEventListener: Great! You are reading the heading :D');
//   // remove event
//   // h1.removeEventListener('mouseenter', alertH1);
// };
// h1.addEventListener('mouseenter', alertH1);

// setInterval(() => {
//   h1.removeEventListener('mouseenter', alertH1);
// }, 3000);
/*
==========
==========
==========
*/
// 202. Event Propagation: Bubbling and Capturing
// theory lecture

/*
============
============
============
*/
// 203. Event Propagation in Practice

// rgb(255 , 255 , 255)

// const randomInt = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1) + min);
// const randomColor = () =>
//   `rgb(${randomInt(0, 255)} , ${randomInt(0, 255)} , ${randomInt(0, 255)})`;

// // console.log(randomColor(0, 255));
// document
//   .querySelector('.nav__link')
//   .addEventListener('click', function (event) {
//     // event.preventDefault();
//     // this in eventHandler it points to the element that we add the event to it
//     // event.target => where the event will happen ==> not the element in this case we need to know which the event it occur
//     // event.currentTarget => the element that event attached on it
//     // bubbling Phase is very useful for something called (event delegation)
//     this.style.backgroundColor = randomColor();
//     console.log('LINK', event.target, event.currentTarget);
//     // note that
//     console.log(this === event.currentTarget);

//     //Stop Propagation => the element never reach to the parent (never do bubbling)
//     // not the good way to stop propagation but it can fix problems in very complex applications with many handlers for the same event
//     // in general not good idea to stop propagation
//     // event.stopPropagation();
//   });
// document
//   .querySelector('.nav__links')
//   .addEventListener('click', function (event) {
//     // event.preventDefault();
//     this.style.backgroundColor = randomColor();
//     console.log('Container', event.target, event.currentTarget);
//   });
// document.querySelector('.nav').addEventListener(
//   'click',
//   function (event) {
//     // event.preventDefault();
//     console.log('Nav', event.target, event.currentTarget);
//     this.style.backgroundColor = randomColor();
//   }

//   //  true to capturing the event => it is very rarely used in these days
//   // true
// );
/*
=================
=================
=================
*/
// 204. Event Delegation: Implementing Page Navigation

// implementing a smooth scrolling in the navigation at the top of code

/*
===============
===============
===============
*/
// 205. DOM Traversing
//   DOM Traversing => walking through the dom we can select the element based on the another element in some situation we need to select an element relative to a certain other element => direct child | direct parent element or we do not know the structure of element of dom in runtime => in all these cases we need dom traversing

// const h1 = document.querySelector('h1');
//  Going Downwards : Selecting  child elements
// querySelector works at element also not just a document
// no matter how children are deep
// console.log(h1.querySelectorAll('.highlight'));
// when we need the direct children we use childNodes
// Nodes can be anything
// console.log(h1.childNodes);
// HTMLCollection
// console.log(h1.children);
// first and last element child
// h1.firstElementChild.style.color = 'white';
// h1.lastElementChild.style.color = 'orangered';

// Going upwards : Selecting Parent
//  for direct parent
// console.log(h1.parentNode);
// console.log(h1.parentElement); // the one we are interested in the same parentNode

// the element which is not a direct parent => closest method
// closest receive a query string just like querySelector | querySelectorAll
//  very useful thing in event delegation
// h1.closest('.header').style.background = 'var( --gradient-secondary)';

// h1 itself
// closest is the opposite of querySelector => the both receive query string as an input but querySelector find children no matter how deep in the dom tree while the closes method finds parents and no matter how far up in the dom tree
// h1.closest('h1').style.background = 'var( --gradient-primary)';

//  Going SideWays: Selecting Siblings
//  in js we can only access the direct sibling => the previous and next one
// most of the time we gonna work with the element not nodes
// console.log(h1.previousElementSibling);
// console.log(h1.nextElementSibling);

// for nodes

// console.log(h1.previousSibling);
// console.log(h1.nextSibling);

// if we need all the sibling not just prev or next => using trick moving up the parent element and then read all the children form there

// console.log(h1.parentElement.children);
//  HTML collection => not an array it still an iterable that we can spread into an array

// [...h1.parentElement.children].forEach(function (element) {
//   if (h1 !== element) element.style.transform = 'scale(0.5)';
// });
/*
  =================
  =================
  =================
*/

/*
  =================
  =================
  =================
*/

// 215. Lifecycle DOM Events
//  the first event ==> DOM content loaded => this event is fired by document when the html is completely parsed (html has been downloaded or covert it to dom tree) also all script must be downloaded and executed before the dom content loaded event can happen

// this event not wait for images or other external resources to load => just HTML and JavaScript must be loaded
// document.addEventListener('DOMContentLoaded', function (e) {
//   console.log('HTML Parsed and DOM Tree Built!', e);
// });

// load event ==> not just html but css , images and external resources

// window.addEventListener('load', function (e) {
//   console.log('Page Fully Loaded', e);
// });

// beforeunload event => created immediately before a user is about to leave a page

// window.addEventListener('beforeunload', function (e) {
//   e.preventDefault();
//   console.log(e);
//   e.returnValue = '';
// });
/*
==================
==================
==================

*/

// 216. Efficient Script Loading: defer and async
