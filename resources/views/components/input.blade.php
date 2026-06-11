@props(['label', 'type' => 'text', 'placeholder' => '', 'required' => false, 'name' => '', 'value' => '', 'class' => ''])

<div class="form-group {{ $class }}">
    @if($label)
        <label for="{{ $name }}" class="form-label">
            {{ $label }}
            @if($required) <span class="required-star">*</span> @endif
        </label>
    @endif
    <input 
        type="{{ $type }}" 
        id="{{ $name }}" 
        name="{{ $name }}" 
        value="{{ $value }}" 
        placeholder="{{ $placeholder }}" 
        class="form-control"
        @if($required) required @endif
    />
</div>
