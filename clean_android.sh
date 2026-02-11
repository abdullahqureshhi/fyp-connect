#!/bin/bash

# clean_android.sh
# A script to wipe Android build artifacts and perform a fresh build.

WATCHMAN_COMMAND="watchman watch-del-all"
CLEAN_COMMAND="./gradlew clean"
BUILD_TYPE=${1:-debug} # Default to debug if no argument provided

echo "--- Cleaning React Native and Android cache ---"

# Clear Watchman
if command -v watchman &> /dev/null
then
    echo "Clearing Watchman cache..."
    $WATCHMAN_COMMAND
fi

# Wipe Android build and .gradle folders
echo "Wiping android/app/build and android/.gradle..."
rm -rf android/app/build
rm -rf android/.gradle

# Enter android directory
cd android

# Run gradlew clean
echo "Running ./gradlew clean..."
$CLEAN_COMMAND

# Trigger fresh build
if [ "$BUILD_TYPE" == "release" ]; then
    echo "Trigerring fresh assembleRelease build..."
    ./gradlew assembleRelease
else
    echo "Trigerring fresh assembleDebug build..."
    ./gradlew assembleDebug
fi

echo "--- Clean build process initiated ---"
