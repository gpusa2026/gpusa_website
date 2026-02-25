# Add lang-dropdown-fix.css to all main HTML files

FILES="
donate.html
donate-one-time.html
donate-recurring.html
programs.html
stories.html
where-we-work.html
financial-accountability.html
contact.html
media-kit.html
privacy-policy.html
terms-of-service.html
program-education.html
program-healthcare.html
program-wash.html
program-community-development.html
program-emergency-relief.html
program-dprk.html
program-domestic.html
"

for file in $FILES; do
    echo "Processing $file..."
done

echo "Add this line after css/style.css in all files:"
echo '<link rel="stylesheet" href="css/lang-dropdown-fix.css">'
