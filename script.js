/* ==========================================
           APPLICATION STATE
           Stores the current state of the app
           ========================================== */
        const AppState = {
            isDarkMode: false,
            isRTL: false,
            isBold: false,
            fontSize: 18,
            currentText: ''
        };

        /* ==========================================
           DOM ELEMENTS
           Cache references to DOM elements we'll use
           ========================================== */
        const elements = {
            // Modal elements
            modal: document.getElementById('modal'),
            openModalBtn: document.getElementById('openModalBtn'),
            closeModalBtn: document.getElementById('closeModalBtn'),
            cancelBtn: document.getElementById('cancelBtn'),
            loadTextBtn: document.getElementById('loadTextBtn'),
            textInput: document.getElementById('textInput'),
            
            // Control elements
            controls: document.getElementById('controls'),
            darkModeBtn: document.getElementById('darkModeBtn'),
            boldBtn: document.getElementById('boldBtn'),
            rtlBtn: document.getElementById('rtlBtn'),
            newTextBtn: document.getElementById('newTextBtn'),
            fontSizeSlider: document.getElementById('fontSizeSlider'),
            fontSizeValue: document.getElementById('fontSizeValue'),
            
            // Content elements
            readingArea: document.getElementById('readingArea'),
            welcomeMessage: document.getElementById('welcomeMessage')
        };

        /* ==========================================
           MODAL FUNCTIONS
           Open and close the text input modal
           ========================================== */
        function openModal() {
            elements.modal.classList.add('active');
            elements.textInput.focus(); // Auto-focus on the textarea
        }

        function closeModal() {
            elements.modal.classList.remove('active');
            elements.textInput.value = ''; // Clear the input
        }

        /* ==========================================
           TEXT LOADING
           Load text from the modal into the reading area
           ========================================== */
        function loadText() {
            const text = elements.textInput.value.trim();
            
            // Check if user entered any text
            if (text === '') {
                alert('Please paste some text first!');
                return;
            }

            // Update state
            AppState.currentText = text;
            
            // Update UI
            elements.readingArea.textContent = text;
            elements.readingArea.classList.add('active');
            elements.controls.classList.add('active');
            elements.welcomeMessage.classList.add('hidden');
            
            // Auto-detect RTL text (checks for Arabic, etc.)
            detectAndSetRTL(text);
            
            closeModal();
        }

        /* ==========================================
           RTL DETECTION
           Automatically detect if text is right-to-left
           ========================================== */
        function detectAndSetRTL(text) {
            // Unicode ranges for RTL scripts:
            // Arabic: 0x0600-0x06FF
            // This regex checks if the text contains RTL characters
            const rtlPattern = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
            
            if (rtlPattern.test(text)) {
                AppState.isRTL = true;
                elements.readingArea.classList.add('rtl');
                elements.rtlBtn.textContent = 'LTR'; // Change button text
            }
        }

        /* ==========================================
           DARK MODE TOGGLE
           Switch between light and dark themes
           ========================================== */
        function toggleDarkMode() {
            AppState.isDarkMode = !AppState.isDarkMode;
            document.body.classList.toggle('dark-mode');
            
            // Update button text
            elements.darkModeBtn.textContent = AppState.isDarkMode ? 'Light Mode' : 'Dark Mode';
        }

        /* ==========================================
           BOLD TOGGLE
           Make the reading area text bold or normal
           ========================================== */
        function toggleBold() {
            AppState.isBold = !AppState.isBold;
            elements.readingArea.classList.toggle('bold');

            // Update button active state
            elements.boldBtn.classList.toggle('active', AppState.isBold);
        }

        /* ==========================================
           RTL TOGGLE
           Switch text direction manually
           ========================================== */
        function toggleRTL() {
            AppState.isRTL = !AppState.isRTL;
            elements.readingArea.classList.toggle('rtl');
            
            // Update button text
            elements.rtlBtn.textContent = AppState.isRTL ? 'LTR' : 'RTL';
        }

        /* ==========================================
           FONT SIZE CONTROL
           Adjust the reading area font size
           ========================================== */
        function updateFontSize(size) {
            AppState.fontSize = size;
            elements.readingArea.style.fontSize = size + 'px';
            elements.fontSizeValue.textContent = size + 'px';
        }

        /* ==========================================
           RESET FUNCTION
           Clear current text and start over
           ========================================== */
        function resetToNewText() {
            elements.readingArea.classList.remove('active');
            elements.controls.classList.remove('active');
            elements.welcomeMessage.classList.remove('hidden');
            elements.readingArea.textContent = '';
            AppState.currentText = '';
            
            // Reset RTL if it was enabled
            if (AppState.isRTL) {
                AppState.isRTL = false;
                elements.readingArea.classList.remove('rtl');
                elements.rtlBtn.textContent = '↔️ RTL';
            }

            // Reset bold if it was enabled
            if (AppState.isBold) {
                AppState.isBold = false;
                elements.readingArea.classList.remove('bold');
                elements.boldBtn.classList.remove('active');
            }
            
            // Open modal for new text
            openModal();
        }

        /* ==========================================
           EVENT LISTENERS
           Wire up all the interactive elements
           ========================================== */
        
        // Modal open/close
        elements.openModalBtn.addEventListener('click', openModal);
        elements.closeModalBtn.addEventListener('click', closeModal);
        elements.cancelBtn.addEventListener('click', closeModal);
        
        // Close modal when clicking outside of it
        elements.modal.addEventListener('click', function(e) {
            if (e.target === elements.modal) {
                closeModal();
            }
        });
        
        // Load text button
        elements.loadTextBtn.addEventListener('click', loadText);
        
        // Allow Enter key to load text (with Ctrl/Cmd modifier)
        elements.textInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                loadText();
            }
        });
        
        // Control buttons
        elements.darkModeBtn.addEventListener('click', toggleDarkMode);
        elements.boldBtn.addEventListener('click', toggleBold);
        elements.rtlBtn.addEventListener('click', toggleRTL);
        elements.newTextBtn.addEventListener('click', resetToNewText);
        
        // Font size slider
        elements.fontSizeSlider.addEventListener('input', function(e) {
            updateFontSize(parseInt(e.target.value));
        });

        /* ==========================================
           INITIALIZATION
           Set initial font size when page loads
           ========================================== */
        updateFontSize(AppState.fontSize);