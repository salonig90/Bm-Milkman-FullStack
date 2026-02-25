app.controller('StaffController', ['$scope', '$http', 'API_BASE_URL', function($scope, $http, API_BASE_URL) {
    $scope.items = [];
    $scope.newItem = {};
    $scope.isEditing = false;

    $scope.loadItems = function() {
        $http.get(API_BASE_URL + '/staff/').then(function(response) {
            $scope.items = response.data;
        }, function(err) {
            console.error("Fetch error:", err);
        });
    };

    $scope.addItem = function() {
        $http.post(API_BASE_URL + '/staff/', $scope.newItem).then(function() {
            $scope.newItem = {};
            $scope.loadItems();
        }, function(err) {
            alert("Error adding staff: " + JSON.stringify(err.data));
        });
    };

    $scope.editItem = function(item) {
        $scope.isEditing = true;
        $scope.newItem = angular.copy(item);
        // Clear password for security during edit
        $scope.newItem.password = ""; 
    };

    $scope.updateItem = function() {
        var dataToUpdate = angular.copy($scope.newItem);
        // If password is blank, remove it from update so it's not overwritten with empty string
        if (!dataToUpdate.password) {
            delete dataToUpdate.password;
        }

        $http.put(API_BASE_URL + '/staff/' + dataToUpdate.id + '/', dataToUpdate).then(function() {
            $scope.cancelEdit();
            $scope.loadItems();
        }, function(err) {
            alert("Error updating staff: " + JSON.stringify(err.data));
        });
    };

    $scope.cancelEdit = function() {
        $scope.isEditing = false;
        $scope.newItem = {};
    };

    $scope.deleteItem = function(id) {
        if(confirm("Are you sure?")) {
            $http.delete(API_BASE_URL + '/staff/' + id + '/').then(function() {
                $scope.loadItems();
            });
        }
    };

    $scope.loadItems();
}]);

