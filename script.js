// Get the saved notices from the browser.
        // If there are no saved notices, start with an empty list.
        let notices = JSON.parse(localStorage.getItem("departmentNotices")) || [];

        // This function saves the notices in the browser.
        function saveNotices() {
            localStorage.setItem("departmentNotices", JSON.stringify(notices));
        }

        // Show or hide the notice form depending on the selected role.
        function changeRole() {
            let role = document.getElementById("userRole").value;
            let formSection = document.getElementById("noticeFormSection");
            let message = document.getElementById("roleMessage");

            if (role === "faculty" || role === "admin") {
                formSection.classList.remove("hidden");
                message.textContent = "You can publish and manage notices.";
            } else {
                formSection.classList.add("hidden");
                message.textContent = "Students can view notices.";
            }

            showNotices();
        }

        // Set today's date as the default publish date.
        document.getElementById("publishDate").value =
            new Date().toISOString().split("T")[0];

        // Run this code when someone submits the notice form.
        document.getElementById("noticeForm").addEventListener("submit", function(event) {
            event.preventDefault();

            let role = document.getElementById("userRole").value;

            // Do not allow students to publish notices.
            if (role !== "faculty" && role !== "admin") {
                alert("Only Faculty and Admin can publish notices.");
                return;
            }

            let title = document.getElementById("noticeTitle").value;
            let description = document.getElementById("noticeDescription").value;
            let category = document.getElementById("noticeCategory").value;
            let priority = document.getElementById("noticePriority").value;
            let publishDate = document.getElementById("publishDate").value;
            let expiryDate = document.getElementById("expiryDate").value;
            let fileInput = document.getElementById("noticeFile");

            // Check that the expiry date is not before the publish date.
            if (expiryDate < publishDate) {
                alert("Expiry date cannot be before the publish date.");
                return;
            }

            // Save the selected file name. The file itself is not uploaded.
            let attachmentName = "";
            if (fileInput.files.length > 0) {
                attachmentName = fileInput.files[0].name;
            }

            // Make one notice object and add it to the notices list.
            let newNotice = {
                id: Date.now(),
                title: title,
                description: description,
                category: category,
                priority: priority,
                publishDate: publishDate,
                expiryDate: expiryDate,
                attachment: attachmentName,
                pinned: false,
                archived: false,
                authorRole: role
            };

            notices.push(newNotice);
            saveNotices();

            // Clear the form after publishing.
            document.getElementById("noticeForm").reset();
            document.getElementById("publishDate").value =
                new Date().toISOString().split("T")[0];

            showNotices();
            alert("Notice published successfully!");
        });

        // This function displays notices on the page.
        function showNotices() {
            let noticeList = document.getElementById("noticeList");
            let searchText = document.getElementById("searchInput").value.toLowerCase();
            let selectedCategory = document.getElementById("categoryFilter").value;
            let selectedView = document.getElementById("noticeView").value;
            let today = new Date().toISOString().split("T")[0];

            noticeList.innerHTML = "";

            // Sort notices so pinned notices appear first.
            let sortedNotices = [...notices].sort(function(a, b) {
                return b.pinned - a.pinned;
            });

            let visibleCount = 0;

            for (let i = 0; i < sortedNotices.length; i++) {
                let notice = sortedNotices[i];

                // Check whether this notice matches the search text.
                let textToSearch = (notice.title + " " + notice.description).toLowerCase();
                let matchesSearch = textToSearch.includes(searchText);

                // Check whether this notice matches the selected category.
                let matchesCategory =
                    selectedCategory === "All" || notice.category === selectedCategory;

                // Check whether the notice is expired.
                let isExpired = notice.expiryDate < today;

                // Decide which notices should be shown.
                let matchesView = false;

                if (selectedView === "active") {
                    matchesView = !notice.archived && !isExpired && notice.publishDate <= today;
                } else if (selectedView === "pinned") {
                    matchesView = notice.pinned && !notice.archived && !isExpired;
                } else if (selectedView === "archive") {
                    matchesView = notice.archived || isExpired;
                } else if (selectedView === "all") {
                    matchesView = true;
                }

                if (matchesSearch && matchesCategory && matchesView) {
                    visibleCount++;

                    let card = document.createElement("div");
                    card.className = "notice-card";

                    if (notice.pinned) {
                        card.classList.add("pinned");
                    }

                    let priorityClass = "";
                    if (notice.priority === "Urgent") {
                        priorityClass = "urgent";
                    } else if (notice.priority === "High") {
                        priorityClass = "high";
                    }

                    // Create the notice content.
                    card.innerHTML = `
                        <h3>${notice.title}</h3>
                        <span class="tag">${notice.category}</span>
                        <span class="tag ${priorityClass}">${notice.priority}</span>
                        ${notice.pinned ? '<span class="tag">Pinned</span>' : ''}

                        <p class="notice-description">${notice.description}</p>

                        <div class="notice-info">
                            Published: ${notice.publishDate}<br>
                            Expires: ${notice.expiryDate}<br>
                            Posted by: ${notice.authorRole}
                        </div>

                        ${notice.attachment ? '<p class="attachment">Attachment: ' + notice.attachment + '</p>' : ''}

                        <div class="notice-actions">
                            <button onclick="togglePin(${notice.id})">Pin / Unpin</button>
                            <button class="secondary-button" onclick="toggleArchive(${notice.id})">Archive / Restore</button>
                            <button class="delete-button" onclick="deleteNotice(${notice.id})">Delete</button>
                        </div>
                    `;

                    // Students can read notices but cannot manage them.
                    let role = document.getElementById("userRole").value;
                    if (role === "student") {
                        card.querySelector(".notice-actions").classList.add("hidden");
                    }

                    noticeList.appendChild(card);
                }
            }

            if (visibleCount === 0) {
                noticeList.innerHTML = '<p class="empty-message">No notices found.</p>';
            }

            document.getElementById("listHeading").textContent =
                selectedView === "archive" ? "Archived Notices" : "Published Notices";
        }

        // Pin or unpin a notice.
        function togglePin(id) {
            let role = document.getElementById("userRole").value;
            if (role === "student") {
                alert("Only Faculty and Admin can manage notices.");
                return;
            }

            for (let i = 0; i < notices.length; i++) {
                if (notices[i].id === id) {
                    notices[i].pinned = !notices[i].pinned;
                }
            }

            saveNotices();
            showNotices();
        }

        // Move a notice to the archive or restore it.
        function toggleArchive(id) {
            let role = document.getElementById("userRole").value;
            if (role === "student") {
                alert("Only Faculty and Admin can manage notices.");
                return;
            }

            for (let i = 0; i < notices.length; i++) {
                if (notices[i].id === id) {
                    notices[i].archived = !notices[i].archived;
                }
            }

            saveNotices();
            showNotices();
        }

        // Delete a notice after asking for confirmation.
        function deleteNotice(id) {
            let role = document.getElementById("userRole").value;
            if (role !== "admin") {
                alert("Only Admin can delete notices.");
                return;
            }

            let answer = confirm("Are you sure you want to delete this notice?");
            if (answer) {
                notices = notices.filter(function(notice) {
                    return notice.id !== id;
                });

                saveNotices();
                showNotices();
            }
        }

        // Display saved notices when the website first opens.
        showNotices();
        changeRole();
