const menuToggle = document.getElementById('header_menu_btn')
const menu = document.getElementById('menu')

if(menuToggle && menu){
    menuToggle.addEventListener('click', () => {
        menu.classList.toggle('open')
    })

    headerMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            headerMenu.classList.remove('open');
        });
    });
}