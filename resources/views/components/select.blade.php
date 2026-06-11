@props(['label', 'options' => [], 'required' => false, 'name' => '', 'value' => '', 'class' => ''])

<div class="form-group {{ $class }}">
    @if($label)
        <label for="{{ $name }}" class="form-label">
            {{ $label }}
            @if($required) <span class="required-star">*</span> @endif
        </label>
    @endif
    <select 
        id="{{ $name }}" 
        name="{{ $name }}" 
        class="form-control"
        @if($required) required @endif
    >
        @foreach($options as $option)
            <option value="{{ $option }}" {{ $value == $option ? 'selected' : '' }}>
                {{ $option }}
            </option>
        @endforeach
    </select>
</div>
