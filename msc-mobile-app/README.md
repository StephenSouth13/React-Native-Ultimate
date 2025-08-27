# MSC Mobile Application

## Project Overview
The MSC Mobile Application is designed to provide users with a professional, minimalist, and educational experience. This app serves as a companion to the MSC website, allowing users to access courses, articles, mentor profiles, and community member showcases on their mobile devices.

## Core Design Principles
1. **Content-First:** The UI prioritizes content with generous whitespace, strong typography (Serif for titles, Sans-serif for body), and a muted color palette (dark blues, grays, whites) complemented by brand accents (orange) for call-to-action buttons.
2. **Component Consistency:** The app replicates the visual language of cards, buttons, and layouts from the website to ensure a unified experience across all screens.
3. **Native Experience:** The app is optimized for mobile interaction, utilizing touchable components, native navigation, and smooth transitions, avoiding a simple web view.

## Technical Stack
- **Frontend:** React Native (Expo), TypeScript, NativeWind (for Tailwind CSS)
- **Navigation:** React Navigation (Stack & Tab Navigator)
- **Backend:** Go API (to be consumed later; mock data is used for now)

## Installation
To get started with the MSC Mobile Application, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd msc-mobile-app
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```

## Screens Overview
- **HomeScreen:** Landing page showcasing key features and navigation options.
- **CoursesScreen:** Lists available courses in a grid or list layout.
- **ProjectsScreen:** Displays ongoing or completed projects within the MSC community.
- **ArticlesScreen:** Lists all articles in a visually appealing way.
- **MentorDetailScreen:** Showcases a mentor's profile, including biography and experience.
- **MSCerScreen:** Displays a gallery of MSC community members.
- **PartnersScreen:** Showcases MSC's partners in a grid layout.
- **ContactScreen:** Provides contact information and a form for user inquiries.
- **ProfileScreen:** Allows users to view and edit their profile information.
- **LoginScreen:** Handles user login with email and password input.
- **RegisterScreen:** Manages user registration with necessary fields.

## Contribution
Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.