// Toggle mode handler

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById('themeIcon');
const text = document.querySelectorAll('.text-col');
const boxes = document.querySelectorAll(".box"); // nodelist
const header = document.querySelector('.head');

const textArray = Array.from(text);     // returns an array from a nodelist that is a aray like 
const boxArray = Array.from(boxes); // returns an array from a nodelist that is a aray like 
    // console.log(boxArray)

const themeHandler = function(){
    const isDark = document.body.classList.toggle('dark-mode');

    if (isDark) {
        // change icon to moon
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');

        header.classList.remove('bgcol-7');
        header.classList.add('bgcol-1');

      boxArray.forEach(box=> {
        box.classList.remove('bgcol-8');
        box.classList.add('bgcol-1');
      });

      boxArray.forEach(box => {
        box.classList.remove('text-col');
        box.classList.add('default-btn-dark');
      })

      textArray.forEach(t => {
       t.classList.remove('text-light');
       t.classList.add('text-dark')
      });
      localStorage.setItem('theme', 'dark');
    } else {
        // change icon to sun
        document.body.classList.remove('dark-mode')
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');

        header.classList.add('bgcol-7');
        header.classList.remove('bgcol-1');

        boxArray.forEach(box=> {
            box.classList.remove('bgcol-1');
            box.classList.add('bgcol-8');
        });

        textArray.forEach(t => {
            t.classList.remove('text-dark');
            t.classList.add('text-light')
        });
        localStorage.setItem('theme', 'light')
       
    }
}
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  themeHandler(); // apply dark theme on load
}
themeToggle.addEventListener('click', themeHandler);

// Filter mode for all, active and inactive

const allbtn = document.querySelector('.link button:nth-child(1)');  // wat if i dont put button??, i only write .link: nth child(1)
const activebtn = document.querySelector('.link button:nth-child(2)');
const inactivebtn = document.querySelector('.link button:nth-child(3)');

const items = document.querySelectorAll('.item');

function showAll () {
    items.forEach(items => {
        items.style.display = 'block';
    })
}
function showActive() {
    items.forEach(items => {
        const checkbox = items.querySelector('.toggle-checkbox') 
            if(checkbox && checkbox.checked) {
                items.style.display = 'block';
            } else {
                items.style.display = 'none';
            }
    })
}

function showInactive() {
    items.forEach(items => {
        const checkbox = items.querySelector('.toggle-checkbox')
        if(checkbox && !checkbox.checked) {
            items.style.display = 'block';
        } else {
            items.style.display = 'none';
        }
    })
}




allbtn.addEventListener('click', showAll);
activebtn.addEventListener('click', showActive);
inactivebtn.addEventListener('click', showInactive);
