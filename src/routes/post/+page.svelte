<script> 

import { enhance } from '$app/forms';

</script>

<main class="add-post">
    <form method="POST" class="box" use:enhance>

        <div class="post-block">
            <!--Title-->
            <label for="post-title">TITLE</label>
            <input type="text" class="post-title" placeholder="Title" required>
    
            <!---Message--->
            <label for="message">MESSAGE</label>
            <textarea class="post-message" placeholder="Message" required></textarea>
    
            <!---Post button--->
            <button class="post-upload"> Post!
                <img class="mail-sent" src="./assets/images/icons/accessory-icon/mail icon.svg" alt="SENT"/>
            </button>    

        </div>
    </form>
</main>

<style>

</style>