const a_hover = new Audio('./assets/snd/a_hover.wav');
const a_click = new Audio('./assets/snd/a_click.wav');

const links = document.querySelectorAll('a.li');


  // 3. Loop through links and attach the hover event
links.forEach(link =>
{
    link.addEventListener('mouseenter', () =>
    {
        a_hover.loop = false;
        a_hover.volume = 0.5;

        a_hover.play().catch(error =>
        {
            console.log("Audio playback blocked. Click the page once first!", error);
        });
    });

    link.addEventListener('click', () =>
    {
        a_click.loop = false;
        a_click.volume = 0.2;

        a_click.play().catch(error =>
        {
            console.log("Audio playback blocked. Click the page once first!", error);
        });
    });



});
