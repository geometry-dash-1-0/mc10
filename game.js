// Initialize the internal WebAssembly JVM
cheerpjInit({
    // Points directly to the file inside your repository root
    preloadJar: ["/app/browsercraft.jar"]
}).then(function() {
    // Executes the main class inside your file, forcing the 1.0 client path
    cheerpjRunMain("com.leaningtech.browsercraft.Main", "/app/browsercraft.jar", "--version", "1.0");
});
