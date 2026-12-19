<script>
    let open = $state(true);
    let busy = false;
    let dark = $state(true);

    function toggle() {
        if (busy) return;
        busy = true;
        open = !open;

        setTimeout(() => {
            busy = false;
        }, 1500);
    }

    function applyTheme() {
        document.documentElement.classList.toggle('dark', dark);
    }

    function toggleTheme() {
        dark = !dark;
        applyTheme();
    }

</script>

<main class="main-block">
    
    <!---Nav bar--->
    <nav class:open class:close={!open}>
        <button class="nav-toggle" aria-label={open ? "Open" : "Close"} onclick={toggle}>
            <span class="material-symbols-outlined vanish" class:vanish={open}>menu</span>
        </button>

        <button class="nav-header" class:vanish={!open} aria-label="Toggle theme" onclick={toggleTheme}>Blog Wog</button>

        <div class="nav-links" class:vanish={!open}>
             <a href="" class="nav-home"> 
                HOME
                <span class="link-overlay"></span>
             </a>

             <a href="/post" class="nav-post">
                POST
                <span class="link-overlay"></span>   
            </a>
        </div>    
    </nav>

    <!---Posts--->
   <div class="block">
        <div>

        </div>
   </div>
</main>