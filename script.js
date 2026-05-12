        // ===== LOADER =====
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('loader').classList.add('hidden');
                document.querySelector('.hero').classList.add('loaded');
                revealOnScroll();
            }, 800);
        });

        // ===== PARTICLES =====
        (function() {
            var canvas = document.getElementById('particlesCanvas');
            var ctx = canvas.getContext('2d');
            var particles = [];
            var w, h;
            var mouse = { x: null, y: null };

            function resize() {
                w = canvas.width = window.innerWidth;
                h = canvas.height = window.innerHeight;
            }
            resize();
            window.addEventListener('resize', resize);

            window.addEventListener('mousemove', function(e) {
                mouse.x = e.clientX;
                mouse.y = e.clientY;
            });

            function Particle() {
                this.reset();
            }

            Particle.prototype.reset = function() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.life = Math.random() * 200 + 100;
                this.maxLife = this.life;
            };

            Particle.prototype.update = function() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.life--;

                if (mouse.x !== null) {
                    var dx = this.x - mouse.x;
                    var dy = this.y - mouse.y;
                    var dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        var force = (120 - dist) / 120;
                        this.speedX += (dx / dist) * force * 0.3;
                        this.speedY += (dy / dist) * force * 0.3;
                    }
                }

                this.speedX *= 0.98;
                this.speedY *= 0.98;

                if (this.life <= 0 || this.x < -10 || this.x > w + 10 || this.y < -10 || this.y > h + 10) {
                    this.reset();
                }
            };

            Particle.prototype.draw = function() {
                var fade = this.life / this.maxLife;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(200, 164, 106, ' + (this.opacity * fade) + ')';
                ctx.fill();
            };

            for (var i = 0; i < 60; i++) {
                particles.push(new Particle());
            }

            function animate() {
                ctx.clearRect(0, 0, w, h);
                for (var i = 0; i < particles.length; i++) {
                    particles[i].update();
                    particles[i].draw();
                }

                for (var a = 0; a < particles.length; a++) {
                    for (var b = a + 1; b < particles.length; b++) {
                        var dx = particles[a].x - particles[b].x;
                        var dy = particles[a].y - particles[b].y;
                        var distance = Math.sqrt(dx * dx + dy * dy);
                        if (distance < 100) {
                            var alpha = (1 - distance / 100) * 0.15;
                            ctx.beginPath();
                            ctx.moveTo(particles[a].x, particles[a].y);
                            ctx.lineTo(particles[b].x, particles[b].y);
                            ctx.strokeStyle = 'rgba(200, 164, 106, ' + alpha + ')';
                            ctx.lineWidth = 0.5;
                            ctx.stroke();
                        }
                    }
                }
                requestAnimationFrame(animate);
            }
            animate();
        })();

        // ===== I18N =====
        var i18n = {
            ru: {
                theme_label: 'Тема оформления', dark: 'Тёмная', light: 'Светлая', warm: 'Чайхона',
                lang_label: 'Язык',
                hero_badge: 'С 1998 года', hero_title_text: 'Ошхона',
                hero_sub: 'Вкус восточной кухни • быстро • свежо • удобно',
                menu_btn: 'Меню', call_btn: 'Позвонить', order_btn: 'Заказать',
                nav_plov: '🍚 Плов', nav_shash: '🍢 Шашлыки', nav_first: '🍲 Первые',
                nav_breakfast: '🍳 Завтрак', nav_second: '🍖 Вторые', nav_sides: '🥔 Гарниры',
                nav_drinks: '🥤 Напитки', nav_salads: '🥗 Салаты', nav_contact: '📞 Контакты',
                plov_title: 'Плов',
                plov_desc: 'Настоящий таджикский плов в казане на открытом огне. Рис девзира, молодая баранина, морковь, нут и ароматные специи.',
                plov_name: 'Плов (1 порция)', plov_fire: 'На огне', plov_time: '4 часа',
                order_plov: 'Заказать плов', call_for_order: 'Позвонить',
                shash_title: 'Шашлыки',
                s1: 'Шашлык баранина', s2: 'Шашлык говядина', s3: 'Шашлык курица',
                s4: 'Шашлык печень', s5: 'Шашлык крылышки', s6: 'Шашлык фарш', s7: 'Шашлык рулет',
                order_shash: 'Заказать шашлык',
                first_title: 'Первые блюда',
                f1: 'Борщ', f2: 'Рассольник', f3: 'Суп горох', f4: 'Лагман',
                f5: 'Мастова', f6: 'Пельмени', f7: 'Тефтель шурпа',
                f8: 'Шурпа говяжья', f9: 'Шурпа баранина', f10: 'Галупсий шурва',
                b_title: 'Завтрак', b1: 'Яйцо', b2: 'Сосиска', b3: 'Колбаса (100гр)',
                sec_title: 'Вторые блюда',
                sec1: 'Окорочка', sec2: 'Котлета', sec3: 'Печень (100гр)',
                sec4: 'Кабоб баранина (100гр)', sec5: 'Кабоб говядина (100гр)',
                side_title: 'Гарниры',
                sid1: 'Рис', sid2: 'Пюре', sid3: 'Гречка', sid4: 'Макароны', sid5: 'Картофель фри',
                drink_title: 'Напитки',
                d1: 'Чай', d2: 'Кофе чёрный', d3: 'Кофе молочный', d4: 'Сок абрикос', d5: 'Компот',
                salad_title: 'Салаты', sal1: 'Шакароб', sal2: 'Салат свежий',
                contact_title: 'Контакты', addr_title: 'Адрес',
                addr_text: 'ул. Рудаки, 42<br>Душанбе, Таджикистан',
                hours_title: 'Часы работы',
                hours_text: 'Пн — Чт: <strong>10:00 — 22:00</strong><br>Пт — Сб: <strong>10:00 — 23:00</strong><br>Воскресенье: <strong>10:00 — 22:00</strong>',
                phone_title: 'Телефон',
                footer_text: '© 2026 Все права защищены • Душанбе'
            },
            tj: {
                theme_label: 'Мавзӯъи дизайн', dark: 'Торик', light: 'Равшан', warm: 'Чойхона',
                lang_label: 'Забон',
                hero_badge: 'Аз соли 1998', hero_title_text: 'Ошхона',
                hero_sub: 'Таъми ошхонаи шарқӣ • тез • тоза • қулай',
                menu_btn: 'Меню', call_btn: 'Занг задан', order_btn: 'Фармоиш',
                nav_plov: '🍚 Ош', nav_shash: '🍢 Кабоб', nav_first: '🍲 Шӯрбо',
                nav_breakfast: '🍳 Наҳорӣ', nav_second: '🍖 Таомҳо', nav_sides: '🥔 Иловаҳо',
                nav_drinks: '🥤 Нӯшокиҳо', nav_salads: '🥗 Салатҳо', nav_contact: '📞 Тамос',
                plov_title: 'Ош',
                plov_desc: 'Оши тоҷикӣ дар казони воқеӣ дар оташ. Биринҷ девзира, гӯшти буз, сабзӣ, нахӯд ва адвиётҳои хушбӯй.',
                plov_name: 'Ош (1 порция)', plov_fire: 'Дар оташ', plov_time: '4 соат',
                order_plov: 'Фармоиши ош', call_for_order: 'Занг задан',
                shash_title: 'Кабоб',
                s1: 'Кабоби буз', s2: 'Кабоби гов', s3: 'Кабоби мурғ',
                s4: 'Кабоби ҷигар', s5: 'Кабоби боли мурғ', s6: 'Кабоби фарш', s7: 'Кабоби рулет',
                order_shash: 'Фармоиши кабоб',
                first_title: 'Шӯрбоҳо',
                f1: 'Борш', f2: 'Рассольник', f3: 'Шӯрбои нахӯд', f4: 'Лағмон',
                f5: 'Мастоба', f6: 'Пелмен', f7: 'Тефтели шӯрбо',
                f8: 'Шӯрбои гов', f9: 'Шӯрбои буз', f10: 'Галупсий шӯрбо',
                b_title: 'Наҳорӣ', b1: 'Тухм', b2: 'Сосиска', b3: 'Колбаса (100гр)',
                sec_title: 'Таомҳои асосӣ',
                sec1: 'Окорок', sec2: 'Котлета', sec3: 'Ҷигар (100гр)',
                sec4: 'Кабоби буз (100гр)', sec5: 'Кабоби гов (100гр)',
                side_title: 'Иловаҳо',
                sid1: 'Биринҷ', sid2: 'Пюре', sid3: 'Гречка', sid4: 'Макарон', sid5: 'Картошка фри',
                drink_title: 'Нӯшокиҳо',
                d1: 'Чой', d2: 'Қаҳваи сиёҳ', d3: 'Қаҳваи ширӣ', d4: 'Шарбати зардолу', d5: 'Компот',
                salad_title: 'Салатҳо', sal1: 'Шакароб', sal2: 'Салати тоза',
                contact_title: 'Тамос', addr_title: 'Суроға',
                addr_text: 'кӯч. Рӯдакӣ, 42<br>Душанбе, Тоҷикистон',
                hours_title: 'Соатҳои корӣ',
                hours_text: 'Душ — Панҷ: <strong>10:00 — 22:00</strong><br>Ҷумъа — Шанбе: <strong>10:00 — 23:00</strong><br>Якшанбе: <strong>10:00 — 22:00</strong>',
                phone_title: 'Телефон',
                footer_text: '© 2026 Ҳамаи ҳуқуқҳо ҳифз шудаанд • Душанбе'
            },
            uz: {
                theme_label: 'Mavzu', dark: 'Qorongʻi', light: 'Yorugʻ', warm: 'Choyxona',
                lang_label: 'Til',
                hero_badge: '1998 yildan', hero_title_text: 'Oshxona',
                hero_sub: 'Sharq oshxonasi taʼmi • tez • yangi • qulay',
                menu_btn: 'Menyu', call_btn: 'Qoʻngʻiroq', order_btn: 'Buyurtma',
                nav_plov: '🍚 Osh', nav_shash: '🍢 Kabob', nav_first: '🍲 Shoʻrva',
                nav_breakfast: '🍳 Nonushta', nav_second: '🍖 Taomlar', nav_sides: '🥔 Qoʻshimchalar',
                nav_drinks: '🥤 Ichimliklar', nav_salads: '🥗 Salatlar', nav_contact: '📞 Aloqa',
                plov_title: 'Osh',
                plov_desc: 'Haqiqiy tojik oshi ochiq olovda qozonda. Devzira guruch, yosh qoʻy goʻshti, sabzi, noʻxat va xushboʻy ziravorlar.',
                plov_name: 'Osh (1 porsiya)', plov_fire: 'Olovda', plov_time: '4 soat',
                order_plov: 'Osh buyurtma qilish', call_for_order: 'Qoʻngʻiroq qilish',
                shash_title: 'Kabob',
                s1: 'Qoʻy kabobi', s2: 'Mol kabobi', s3: 'Tovuq kabobi',
                s4: 'Jigar kabobi', s5: 'Tovuq qanoti', s6: 'Farsh kabob', s7: 'Rulo kabob',
                order_shash: 'Kabob buyurtma qilish',
                first_title: "Shoʻrvalar",
                f1: 'Borsh', f2: 'Rassolnik', f3: "Noʻxoʻt shoʻrvasi", f4: "Lagʻmon",
                f5: 'Mastava', f6: 'Pelmen', f7: 'Teftel shoʻrva',
                f8: "Mol shoʻrvasi", f9: "Qoʻy shoʻrvasi", f10: 'Galupsiy shoʻrva',
                b_title: 'Nonushta', b1: 'Tuxum', b2: 'Sosiska', b3: 'Kolbasa (100gr)',
                sec_title: 'Asosiy taomlar',
                sec1: 'Okorochka', sec2: 'Kotleta', sec3: 'Jigar (100gr)',
                sec4: "Qoʻy kabobi (100gr)", sec5: "Mol kabobi (100gr)",
                side_title: "Qoʻshimchalar",
                sid1: 'Guruch', sid2: 'Pyure', sid3: 'Grechka', sid4: 'Makaron', sid5: 'Kartoshka fri',
                drink_title: 'Ichimliklar',
                d1: 'Choy', d2: 'Qora qahva', d3: "Sutli qahva", d4: "Oʻrik sharbati", d5: 'Kompot',
                salad_title: 'Salatlar', sal1: 'Shakarob', sal2: 'Yangi salat',
                contact_title: 'Aloqa', addr_title: 'Manzil',
                addr_text: "Rudaki koʻchasi, 42<br>Dushanbe, Tojikiston",
                hours_title: 'Ish vaqti',
                hours_text: "Dush — Pay: <strong>10:00 — 22:00</strong><br>Juma — Shanba: <strong>10:00 — 23:00</strong><br>Yakshanba: <strong>10:00 — 22:00</strong>",
                phone_title: 'Telefon',
                footer_text: "© 2026 Barcha huquqlar himoyalangan • Dushanbe"
            },
            en: {
                theme_label: 'Theme', dark: 'Dark', light: 'Light', warm: 'Chaihouse',
                lang_label: 'Language',
                hero_badge: 'Since 1998', hero_title_text: 'Oshxona',
                hero_sub: 'Eastern cuisine taste • fast • fresh • convenient',
                menu_btn: 'Menu', call_btn: 'Call', order_btn: 'Order',
                nav_plov: '🍚 Plov', nav_shash: '🍢 Kebab', nav_first: '🍲 Soups',
                nav_breakfast: '🍳 Breakfast', nav_second: '🍖 Dishes', nav_sides: '🥔 Sides',
                nav_drinks: '🥤 Drinks', nav_salads: '🥗 Salads', nav_contact: '📞 Contact',
                plov_title: 'Plov',
                plov_desc: 'Authentic Tajik plov in a cauldron over open fire. Devzira rice, young lamb, carrots, chickpeas and aromatic spices.',
                plov_name: 'Plov (1 portion)', plov_fire: 'Over fire', plov_time: '4 hours',
                order_plov: 'Order Plov', call_for_order: 'Call us',
                shash_title: 'Kebab',
                s1: 'Lamb kebab', s2: 'Beef kebab', s3: 'Chicken kebab',
                s4: 'Liver kebab', s5: 'Wings', s6: 'Minced kebab', s7: 'Roll kebab',
                order_shash: 'Order Kebab',
                first_title: 'Soups',
                f1: 'Borsch', f2: 'Rassolnik', f3: 'Pea soup', f4: 'Lagman',
                f5: 'Mastova', f6: 'Pelmeni', f7: 'Meatball shurpa',
                f8: 'Beef shurpa', f9: 'Lamb shurpa', f10: 'Galupsiy shurva',
                b_title: 'Breakfast', b1: 'Egg', b2: 'Sausage', b3: 'Sausage meat (100g)',
                sec_title: 'Main Dishes',
                sec1: 'Thigh', sec2: 'Cutlet', sec3: 'Liver (100g)',
                sec4: 'Lamb kebab (100g)', sec5: 'Beef kebab (100g)',
                side_title: 'Sides',
                sid1: 'Rice', sid2: 'Mashed potatoes', sid3: 'Buckwheat', sid4: 'Pasta', sid5: 'French fries',
                drink_title: 'Drinks',
                d1: 'Tea', d2: 'Black coffee', d3: 'Coffee with milk', d4: 'Apricot juice', d5: 'Compote',
                salad_title: 'Salads', sal1: 'Shakarob', sal2: 'Fresh salad',
                contact_title: 'Contact', addr_title: 'Address',
                addr_text: '42 Rudaki Street<br>Dushanbe, Tajikistan',
                hours_title: 'Working hours',
                hours_text: 'Mon — Thu: <strong>10:00 — 22:00</strong><br>Fri — Sat: <strong>10:00 — 23:00</strong><br>Sunday: <strong>10:00 — 22:00</strong>',
                phone_title: 'Phone',
                footer_text: '© 2026 All rights reserved • Dushanbe'
            }
        };

        var currentLang = localStorage.getItem('lang') || 'ru';
        var currentTheme = localStorage.getItem('theme') || 'dark';

        function init() {
            setTheme(currentTheme);
            setLang(currentLang, true);
        }

        function setTheme(theme) {
            currentTheme = theme;
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            document.querySelectorAll('.theme-btn').forEach(function(btn) {
                btn.classList.toggle('active', btn.getAttribute('data-theme-val') === theme);
            });
        }

        function setLang(lang, skip) {
            currentLang = lang;
            if (!skip) localStorage.setItem('lang', lang);
            document.documentElement.setAttribute('lang', lang);
            document.querySelectorAll('.lang-btn').forEach(function(btn) {
                btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
            });
            var data = i18n[lang];
            if (!data) return;
            document.querySelectorAll('[data-i18n]').forEach(function(el) {
                var key = el.getAttribute('data-i18n');
                if (data[key] !== undefined) el.innerHTML = data[key];
            });
        }

        function openSettings() {
            document.getElementById('settingsPanel').classList.add('open');
            document.getElementById('settingsBackdrop').classList.add('open');
        }

        function closeSettings() {
            document.getElementById('settingsPanel').classList.remove('open');
            document.getElementById('settingsBackdrop').classList.remove('open');
        }

        // ===== HEADER SCROLL =====
        window.addEventListener('scroll', function() {
            var header = document.getElementById('header');
            header.classList.toggle('scrolled', window.scrollY > 60);

            var backToTop = document.getElementById('backToTop');
            backToTop.classList.toggle('visible', window.scrollY > 400);
        });

        // ===== REVEAL ON SCROLL =====
        function revealOnScroll() {
            var reveals = document.querySelectorAll('.reveal');
            var h = window.innerHeight;
            reveals.forEach(function(el) {
                if (el.getBoundingClientRect().top < h - 60) {
                    el.classList.add('visible');
                }
            });
        }
        window.addEventListener('scroll', revealOnScroll);

        // ===== NAV ACTIVE =====
        var navBtns = document.querySelectorAll('.nav-btn');
        var sections = document.querySelectorAll('section[id]');
        window.addEventListener('scroll', function() {
            var current = '';
            sections.forEach(function(section) {
                if (section.getBoundingClientRect().top <= 150) {
                    current = section.getAttribute('id');
                }
            });
            navBtns.forEach(function(btn) {
                btn.classList.remove('active');
                if (btn.getAttribute('href') === '#' + current) {
                    btn.classList.add('active');
                }
            });
        });

        // ===== SMOOTH SCROLL =====
        document.querySelectorAll('a[href^="#"]').forEach(function(a) {
            a.addEventListener('click', function(e) {
                var href = this.getAttribute('href');
                if (href === '#') return;
                e.preventDefault();
                var target = document.querySelector(href);
                if (target) {
                    var top = target.getBoundingClientRect().top + window.pageYOffset - 120;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            });
        });

        // ===== FLOATING CONTACT TOGGLE =====
        var floatOpen = false;
        function toggleFloat() {
            floatOpen = !floatOpen;
            document.getElementById('floatOptions').classList.toggle('open', floatOpen);
            document.getElementById('floatToggle').classList.toggle('open', floatOpen);
        }

        // Close float on outside click
        document.addEventListener('click', function(e) {
            var fc = document.getElementById('floatingContact');
            if (!fc.contains(e.target) && floatOpen) {
                floatOpen = false;
                document.getElementById('floatOptions').classList.remove('open');
                document.getElementById('floatToggle').classList.remove('open');
            }
        });

        // ===== PARALLAX ON HERO =====
        window.addEventListener('scroll', function() {
            var hero = document.querySelector('.hero-bg');
            if (hero) {
                var scrolled = window.pageYOffset;
                hero.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
            }
        });

        init();