document.addEventListener('DOMContentLoaded', function() {
    
    var mainCarImg = document.querySelector('.Os');          
    var desktopNextCar = document.querySelector('.next-car'); 
    var mobilePrevBtn = document.querySelector('.prev-btn');  
    var mobileNextBtn = document.querySelector('.next-btn');  
    var carNameText = document.querySelector('.text');       
    var brandLogo = document.querySelector('.brand-logo');   

    if (mainCarImg) {

        var cars = [
            {
                name: 'BMW E36',
                img: '/static/images/BMW.png',
                mobImg: '/static/images/BMW_mob.jpg',
                logo: '/static/images/BMW_logo.png',
                bgColor: 'rgb(88, 30, 36)'
            },
            {
                name: 'Nissan Skyline R34',
                img: '/static/images/Nissan.jpg',
                mobImg: '/static/images/Nissan_mob.jpg',
                logo: '/static/images/nissan_logo.png',
                bgColor: 'rgb(140, 99, 84)'
            },
            {
                name: 'Mazda MX-5 Miata',
                img: '/static/images/Mazda.jpg',
                mobImg: '/static/images/mazda_mob.jpg',
                logo: '/static/images/mazda_logo.png',
                bgColor: 'rgb(95, 107, 95)'
            }
        ];

        var currentIndex = 0;

        function getCarImage(index) {
            var isMobile = window.innerWidth <= 768;
            return isMobile ? cars[index].mobImg : cars[index].img;
        }

        
        mainCarImg.src = getCarImage(currentIndex);

        window.addEventListener('resize', function() {
            mainCarImg.src = getCarImage(currentIndex);
        });

        function updateGallery(newIndex) {

            mainCarImg.style.opacity = '0';
            mainCarImg.style.transform = 'scale(0.95)';
            if (carNameText) carNameText.style.opacity = '0';
            if (brandLogo) brandLogo.style.opacity = '0';
            if (desktopNextCar) desktopNextCar.style.opacity = '0';

            setTimeout(function() {
                currentIndex = newIndex;
                var nextIndex = (currentIndex + 1) % cars.length;
                mainCarImg.src = getCarImage(currentIndex);

                if (carNameText) carNameText.textContent = cars[currentIndex].name;
                if (brandLogo) brandLogo.src = cars[currentIndex].logo;
                
                if (desktopNextCar) desktopNextCar.src = cars[nextIndex].img;

                document.body.style.backgroundColor = cars[currentIndex].bgColor;

                mainCarImg.style.opacity = '1';
                mainCarImg.style.transform = 'scale(1)';
                if (carNameText) carNameText.style.opacity = '1';
                if (brandLogo) brandLogo.style.opacity = '1';
                if (desktopNextCar) desktopNextCar.style.opacity = '1';
            }, 400);
        }

        if (desktopNextCar) {
            desktopNextCar.addEventListener('click', function() {
                var nextIndex = (currentIndex + 1) % cars.length;
                updateGallery(nextIndex);
            });
        }
        if (mobileNextBtn) {
            mobileNextBtn.addEventListener('click', function() {
                var nextIndex = (currentIndex + 1) % cars.length;
                updateGallery(nextIndex);
            });
        }

        if (mobilePrevBtn) {
            mobilePrevBtn.addEventListener('click', function() {
                var prevIndex = (currentIndex - 1 + cars.length) % cars.length;
                updateGallery(prevIndex);
            });
        }
    }
});