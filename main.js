
particlesJS("particles-js", {
    particles: {
        number: {
            value: 40,
            density: {
                enable: true,
                value_area: 900
            }
        },
        color: {
            value: "#00F59B"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.5
        },
        size: {
            value: 2.5,
            random: true
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#00F59B",
            opacity: 0.22,
            width: 1
        },
        move: {
            enable: true,
            speed: 1
        }
    },
    interactivity: {
        events: {
            onhover: {
                enable: true,
                mode: "grab"
            }
        },
        modes: {
            grab: {
                distance: 180,
                line_linked: {
                    opacity: 0.5
                }
            }
        }
    },
    retina_detect: true
});
