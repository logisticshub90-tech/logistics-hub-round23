// بعد إضافة كلاسات Tailwind جديدة: npx tailwindcss@3 -i styles.src.css -o assets/site.css --minify
module.exports = {
            content: ["./index.html"],
            theme: {
                extend: {
                    fontFamily: {
                        cairo: ['Cairo', 'sans-serif'],
                    },
                    colors: {
                        navy: '#0B2545',
                        navyDark: '#07192F',
                        navyLight: '#133863',
                        gold: '#FBC02D',
                        goldHover: '#E5AA1A',
                        slateLight: '#EEF4F8',
                        whatsapp: '#25D366',
                        whatsappHover: '#1EBE5D',
                    }
                }
            }
        };
