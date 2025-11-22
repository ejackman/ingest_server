

// ok we need to do a few things here. 
// 1 we need so load a configuration file or database to save settings.



// 2 we need to check if the target filesystem is available
// 3 we need to check if the source drives are available or setup watchers to check to see if the source drives become available.
// 4 we need to check the drive against a list of known file structures and copy the files that are in the expected locations.
// 5 we need to delete the files we copy and any additional files that are specified in the configuration data.
// 6 create an api for configuration of the ingest server
// 7 create a websocket to broadcast events.