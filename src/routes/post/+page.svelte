<script> 
import { goto } from '$app/navigation';
</script>

<main class="add-post">
    <div class="post-block">
        <label for="post-title" class="post-title-label">TITLE</label>
        <input type="text" class="post-title" placeholder="Title" required>

        <label for="message" class="post-message-label">MESSAGE</label>
        <textarea class="post-message" placeholder=" Message" required></textarea>
          
        <button class="post-upload"> Post!
            <img class="mail-sent" src="./assets/images/icons/accessory-icon/mail icon.svg" alt="SENT"/>
        </button>
    </div>
</main>