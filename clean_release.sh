#!/bin/bash
echo "🚀 Cleaning Android Build Cache & Resources..."

# Go to android directory
cd android

# Clean Gradle
echo "🧹 Running ./gradlew clean..."
./gradlew clean

# Remove duplicate resources
echo "🗑️  Removing potential duplicate resources in android/app/src/main/res..."
rm -rf app/src/main/res/drawable-*
rm -rf app/src/main/res/raw

echo "✨ Cleanup Complete. Now running assembleRelease..."

# Run assembleRelease with stacktrace to see errors if they persist
./gradlew assembleRelease --stacktrace
