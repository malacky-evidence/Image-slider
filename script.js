let scrollContainer = document.querySelector('.gallery');
let backBtn = document.getElementById('backBtn');
let nextBtn = document.getElementById('nextBtn');


scrollContainer.addEventListener('wheel', (evt) => {
  evt.preventDefault();
  scrollContainer.scrollLeft += evt.deltaY; 
  scrollContainer.scrollBehavior = 'auto' 

  })
nextBtn.addEventListener('click', () => {
  scrollContainer.scrollBehavior = 'smooth';
  scrollContainer.scrollLeft += 300;
  });

backBtn.addEventListener('click', () => {
  scrollContainer.scrollBehavior = 'smooth';
  scrollContainer.scrollLeft -= 300;
  });
