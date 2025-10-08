const modal = document.getElementById("imageModal");
        const modalImg = document.getElementById("modalImage");
        const galleryItems = document.querySelectorAll('.gallery-item img');
        const span = document.getElementsByClassName("close")[0];

        galleryItems.forEach(item => {
            item.onclick = function(){
                modal.style.display = "block";
                modalImg.src = this.src;
            }
        });

        span.onclick = function() { 
            modal.style.display = "none";
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }